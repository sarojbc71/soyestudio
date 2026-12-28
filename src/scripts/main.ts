import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { initMenu } from './menu';
import { initReviews } from './reviews';
import { initStrings } from './strings';
import { initScrollbar } from './scrollbar';

gsap.registerPlugin(ScrollTrigger, SplitText);

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const root = document.documentElement;
const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];

/* ---------- Smooth scroll ---------- */
let lenis: Lenis | null = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, touchMultiplier: 1.4 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
export const scroll = {
  stop: () => lenis?.stop(),
  start: () => lenis?.start(),
  to: (target: string | HTMLElement | number) =>
    lenis ? lenis.scrollTo(target, { offset: 0, duration: 1.4 }) : (typeof target === 'number' ? window.scrollTo({ top: target }) : (typeof target === 'string' ? $(target) : target)?.scrollIntoView()),
};

// In-page links glide instead of jumping, and keep the URL hash.
for (const a of $$<HTMLAnchorElement>('a[data-scroll-link]')) {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (!id?.startsWith('#')) return;
    const target = $(id);
    if (!target) return;
    e.preventDefault();
    scroll.to(target);
    history.replaceState(null, '', id);
  });
}

/* ---------- Header: solid after the hero starts, hides while reading down ---------- */
const header = $('[data-header]');
if (header) {
  let last = 0;
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      // The header stays put under the loader: no state changes until the page is shown.
      if (root.classList.contains('is-loading')) return;
      const y = self.scroll();
      header.classList.toggle('is-scrolled', y > 10);
      const goingDown = y > last;
      if (!root.classList.contains('menu-open')) header.classList.toggle('is-hidden', goingDown && y > 400);
      last = y;
    },
  });
}

initNewTabLinks();
initBookingSource();
initMenu({ scroll, reduced });
initScrollbar({ jump: (y) => (lenis ? lenis.scrollTo(y, { immediate: true }) : window.scrollTo(0, y)) });

/* ---------- Split headings into masked lines ---------- */
// autoSplit re-splits when fonts load or the width changes while the animation runs. Building
// the animation in onSplit lets GSAP carry its progress over to the new lines instead of snapping.
function split(el: HTMLElement, animate?: (lines: HTMLElement[]) => gsap.core.Animation) {
  const s = SplitText.create(el, {
    // autoSplit re-splits on resize and when fonts load; an animation returned from onSplit is
    // carried over at the same progress, so a heading that has already appeared does not replay.
    type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
    onSplit: animate ? (self) => {
      const anim = animate(self.lines as HTMLElement[]);
      // Once the lines have played in, put the heading back to its original markup: plain text
      // for screen readers, and no more re-splitting on resize.
      anim.eventCallback('onComplete', () => self.revert());
      return anim;
    } : undefined,
  });
  el.style.visibility = 'visible';
  return s;
}

/* ---------- Loader, then the hero ---------- */
// Blog pages opened straight from search have no intro panel (see `instant` in Base.astro).
if (root.classList.contains('no-intro')) {
  $('[data-loader]')?.remove();
  try { sessionStorage.setItem('soye-visited', '1'); } catch {}
}
const loader = $('[data-loader]');

// Resolves as the loading panel lifts, so cards near the top don't play their entrance under it.
let showPage = () => {};
const pageShown = new Promise<void>((resolve) => { showPage = resolve; });
if (reduced || !loader) showPage();

// Everything the hero entrance moves starts hidden, so nothing shows at full strength
// under the lifting loader and then blinks out when the entrance begins.
const heroTargets = {
  fade: $$('[data-hero-fade]'),
  cases: $('[data-cases]'),
};
if (!reduced && loader) {
  gsap.set(heroTargets.fade, { opacity: 0, y: 10 });
  // The case studies wait below and rise into place as the loading panel lifts.
  if (heroTargets.cases) gsap.set(heroTargets.cases, { y: () => Math.round(window.innerHeight * 0.12), opacity: 0 });
}

// Built while the loader still covers the page, played as it lifts.
function buildHero() {
  const title = $('[data-hero-title]');
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
  let lineTween: gsap.core.Tween | null = null;
  if (title) {
    split(title, (lines) => {
      // On a re-split, pick up at the same point on the new lines.
      const progress = lineTween ? lineTween.progress() : 0;
      lineTween?.kill();
      lineTween = gsap.fromTo(lines, { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.07, ease: 'power3.out', paused: true });
      lineTween.progress(progress);
      if (tl.isActive() || progress > 0) lineTween.play();
      return lineTween;
    });
  }
  tl.add(() => { lineTween?.play(0); }, 0)
    .to(heroTargets.fade, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, ease: 'power3.out' }, 0.2);
  return tl;
}

function runLoader(): Promise<void> {
  if (!loader) return Promise.resolve();
  if (reduced) { loader.remove(); return Promise.resolve(); }
  // The counting loader plays once per visit. Every later page opens under a plain brand panel
  // (the second half of the page transition) that wipes away as soon as the fonts are ready.
  const quick = root.classList.contains('is-return');
  sessionStorage.setItem('soye-visited', '1');
  scroll.stop();
  root.classList.add('is-loading');

  const count = $('[data-loader-count]', loader)!;
  const bar = $('[data-loader-bar]', loader)!;
  const panel = $('[data-loader-panel]', loader)!;
  const line = $('[data-loader-line]', loader)!;
  const progress = { v: 0 };

  // Real progress: the fonts plus the images above the fold.
  const waits: Promise<unknown>[] = [document.fonts?.ready ?? Promise.resolve()];
  for (const img of $$<HTMLImageElement>('.hero img[loading="eager"]')) {
    if (!img.complete) waits.push(new Promise((r) => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); }));
  }
  let done = 0;
  const total = waits.length;
  const target = { v: 0 };
  waits.forEach((p) => p.then(() => { done++; target.v = (done / total) * 100; }));
  const minTime = quick ? 0 : 2;
  if (quick) target.v = 100;
  const t0 = performance.now();

  return new Promise((resolve) => {
    const tick = () => {
      // A steady count from 0 to 100 over a fixed time. If the page is not ready yet it rests
      // at 99, and only reaches 100 once fonts and the first image have loaded. It never goes back.
      const t = Math.min(1, (performance.now() - t0) / 1000 / minTime);
      const timed = 100 * (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      progress.v = Math.max(progress.v, Math.min(timed, target.v >= 100 ? 100 : 99));
      count.textContent = String(Math.floor(progress.v));
      bar.style.transform = `scaleX(${progress.v / 100})`;
      if (progress.v >= 100) {
        gsap.ticker.remove(tick);
        // Measure pins and split the headline now, while nothing is visible yet.
        ScrollTrigger.refresh();
        const hero = buildHero();
        const out = gsap.timeline({
          onComplete: () => { loader.remove(); root.classList.remove('is-loading'); header?.classList.toggle('is-scrolled', window.scrollY > 10); scroll.start(); resolve(); },
        });
        // As in the design: the line fades, the panel's bottom edge lifts to the top taking the
        // wordmark and count with it, the case studies rise from below, then the headline comes in.
        const lift = quick ? 0 : 0.3;
        if (!quick) out.to(line, { opacity: 0, duration: 0.3, ease: 'power1.out' }, 0.15);
        out.to(panel, { yPercent: -100, duration: quick ? 1.1 : 1.3, ease: 'expo.inOut' }, lift);
        if (heroTargets.cases) out.to(heroTargets.cases, { y: 0, opacity: 1, duration: 1.4, ease: 'power3.out' }, lift + 0.4);
        out.add(() => { hero.play(0); showPage(); }, lift + 0.7);
      }
    };
    gsap.ticker.add(tick);
    // Safety net: never hold the page longer than 4 seconds.
    setTimeout(() => { target.v = 100; }, 4000);
  });
}

/* ---------- Scroll reveals ---------- */
// Cards wait lower down and invisible, then rise into place one after the other. The ease starts
// gently enough to see the whole move; a steeper one looks as if the cards just pop in.
const CARD_DROP = 80;
const rise = async (els: Element[]) => {
  await pageShown;
  // An image that is still being decoded would blink in halfway through, so give it a moment first.
  const images = els.flatMap((el) => $$<HTMLImageElement>('img', el)).filter((img) => img.complete);
  await Promise.race([Promise.allSettled(images.map((img) => img.decode())), new Promise((r) => setTimeout(r, 250))]);
  // Wrapped: a bare tween has a then(), so awaiting it would wait for the whole animation.
  // force3D and will-change (global.css) keep each card on its own layer afterwards as well:
  // dropping the layer on the last frame redraws the card, which shows as a flicker.
  return { tween: gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out', stagger: 0.1, force3D: true, overwrite: 'auto' }) };
};

function initReveals() {
  if (reduced) {
    gsap.set('[data-reveal]', { opacity: 1, y: 0 });
    $$('[data-split]').forEach((el) => (el.style.visibility = 'visible'));
    return;
  }
  for (const el of $$('[data-split]:not([data-hero-title])')) {
    split(el, (lines) => gsap.from(lines, {
      yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.08,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    }));
  }
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }),
  });
  for (const group of $$('[data-stagger]')) {
    const items = $$('[data-stagger-item]', group);
    gsap.set(items, { opacity: 0, y: CARD_DROP });
    ScrollTrigger.create({ trigger: group, start: 'top 85%', once: true, onEnter: () => rise(items) });
  }
  initCards();
  // Rules draw from left to right.
  for (const el of $$('[data-rule]')) {
    gsap.from(el, { scaleX: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  }
}

/* ---------- Project cards ---------- */
// Every project and case study card rises in, one after the other, as its row scrolls into view.
// Filtering the projects lays out a new grid, so the cards that are left play it again.
function initCards() {
  const cards = $$('[data-card]');
  if (!cards.length) return;
  let triggers: ScrollTrigger[] = [];
  let rising: gsap.core.Tween[] = [];
  let round = 0; // goes up with every filter, so an entrance from before it can't carry on
  const play = () => {
    triggers.forEach((t) => t.kill());
    rising.forEach((t) => t.kill());
    rising = [];
    round++;
    const shown = cards.filter((c) => !c.hidden);
    gsap.set(shown, { opacity: 0, y: CARD_DROP });
    triggers = ScrollTrigger.batch(shown, {
      // Measured from the lowered position, so a card's own place is already well in view.
      start: 'top 95%', once: true,
      onEnter: (els) => {
        const n = round;
        rise(els).then(({ tween }) => { if (n === round) rising.push(tween); else tween.kill(); });
      },
    });
  };
  play();
  window.addEventListener('cards:filtered', () => { play(); ScrollTrigger.refresh(); });
}

/* ---------- Hero case studies: an endless marquee you can also drag ---------- */
function initCases() {
  const wrap = $('[data-cases]');
  const track = $('[data-cases-track]');
  if (!wrap || !track || reduced) return;
  root.classList.add('has-cases-marquee');
  // An endless loop both ways: a copy of the set before the originals and one after, so a card is
  // always waiting on either side. The originals stay in the middle, in view.
  const originals = $$('[data-case]', track);
  const copy = () => originals.map((li) => {
    const c = li.cloneNode(true) as HTMLElement;
    c.setAttribute('aria-hidden', 'true');
    c.querySelectorAll('a, button').forEach((el) => el.setAttribute('tabindex', '-1'));
    c.querySelectorAll('img').forEach((img) => { img.loading = 'lazy'; img.removeAttribute('fetchpriority'); });
    return c;
  });
  track.prepend(...copy());
  track.append(...copy());
  // One set's width: from the first card of the leading copy to the first original.
  const setWidth = () => originals[0].offsetLeft - (track.children[0] as HTMLElement).offsetLeft;
  let w = setWidth();
  window.addEventListener('resize', () => { const k = w ? x / w : -1; w = setWidth(); x = k * w; });

  const speed = window.innerWidth < 768 ? 0.5 : 0.7; // px per frame at 60fps
  let x = 0, v = 0, dragging = false, lastX = 0, lastT = 0, visible = true, hovered = false, moved = 0;
  // Hovering the cards slows the drift to a quarter, so a case study is easy to read and click.
  wrap.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hovered = true; });
  wrap.addEventListener('pointerleave', () => { hovered = false; });
  x = -w; // start on the originals, first card at the left edge as in the design
  track.style.transform = `translate3d(${x}px,0,0)`;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(wrap);

  track.addEventListener('dragstart', (e) => e.preventDefault());
  track.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    dragging = true; lastX = e.clientX; lastT = performance.now(); v = 0; moved = 0;
  });
  track.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const now = performance.now(), dx = e.clientX - lastX;
    x += dx; moved += Math.abs(dx);
    // Only a real drag takes the pointer, so a plain click still reaches the case study link.
    if (moved > 6 && !track.hasPointerCapture(e.pointerId)) { track.setPointerCapture(e.pointerId); root.classList.add('is-dragging-cases'); }
    v = (dx / Math.max(1, now - lastT)) * 16.67; // px per frame
    lastX = e.clientX; lastT = now;
  });
  const end = () => { dragging = false; root.classList.remove('is-dragging-cases'); };
  // A drag is not a click: after moving the cards, don't open the case study.
  track.addEventListener('click', (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
  track.addEventListener('pointerup', end);
  track.addEventListener('pointercancel', end);

  gsap.ticker.add((_, dt) => {
    if (!visible && !dragging) return;
    const f = dt / 16.67;
    if (!dragging) {
      // Fling momentum eases back into the steady leftward drift.
      v += (-(hovered ? speed * 0.25 : speed) - v) * Math.min(1, 0.04 * f);
      x += v * f;
    }
    if (w > 0) { x = ((x % w) - w) % w - w; } // keep x in (-2w, -w]: the originals' set, with a copy each side
    track.style.transform = `translate3d(${x}px,0,0)`;
  });
}

/* ---------- Buttons: a letter-by-letter roll on hover (fine pointers only) ---------- */
function initButtons() {
  if (!finePointer || reduced) return;
  for (const btn of $$('.btn')) {
    const [front, back] = $$<HTMLElement>('.btn__label > span', btn);
    if (!front || !back) continue;
    // Split on first hover, not on load: a button that starts hidden (like the contact form's
    // success screen) has no layout yet, and splitting it then jumbles the spaces.
    let tl: gsap.core.Timeline | null = null;
    const build = () => {
      const a = new SplitText(front, { type: 'chars', charsClass: 'btn__char' }).chars;
      const b = new SplitText(back, { type: 'chars', charsClass: 'btn__char' }).chars;
      // The back copy sits in place; its letters start one line below.
      gsap.set(back, { y: 0 });
      gsap.set(b, { yPercent: 110 });
      return gsap.timeline({ paused: true, defaults: { duration: 0.5, ease: 'power3.inOut', stagger: 0.018 } })
        .to(a, { yPercent: -110 }, 0)
        .to(b, { yPercent: 0 }, 0);
    };
    // Every hover rolls the same way (new letters up from below). Leaving resets instantly
    // instead of playing backwards, so the letters never drop back in from the top.
    btn.addEventListener('pointerenter', () => { tl ??= build(); tl.restart(); });
    btn.addEventListener('pointerleave', () => tl?.pause(0));
  }
}

/* ---------- Page transitions ---------- */
// A click on a link to another page of the site raises the brand panel from the bottom until it
// covers the screen, then navigates. The next page opens under the same panel and wipes it away.
function initPageTransitions() {
  const wrap = $('[data-ptrans]');
  const panel = $('[data-ptrans-panel]', wrap ?? undefined);
  if (!wrap || !panel || reduced) return;
  gsap.set(panel, { yPercent: 100 });
  let leaving = false;
  document.addEventListener('click', (e) => {
    if (leaving || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a || a.target && a.target !== '_self' || a.hasAttribute('download') || a.hasAttribute('data-scroll-link')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
    // Same page (or just an anchor on it): let the browser handle it.
    if (url.pathname === location.pathname && url.search === location.search) return;
    e.preventDefault();
    leaving = true;
    wrap.classList.add('is-active');
    scroll.stop();
    gsap.to(panel, { yPercent: 0, duration: 0.8, ease: 'expo.inOut', onComplete: () => { location.href = url.href; } });
  });
  // Coming back with the browser's back button can restore this page with the panel still up.
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    leaving = false;
    gsap.set(panel, { yPercent: 100 });
    wrap.classList.remove('is-active');
    scroll.start();
  });
}

/* ---------- Booking links: tell Cal.com which button a booking came from ----------
   Fills a hidden Cal.com booking question with the button and page, e.g.
   "Pricing card: Business website | /pricing/". Visitors never see the field. */
function initBookingSource() {
  const { bookingUrl, bookingField } = document.documentElement.dataset;
  if (!bookingUrl || !bookingField) return;
  const heading = (a: Element) =>
    a.closest('section')?.querySelector('h1, h2')?.textContent?.trim().replace(/\s+/g, ' ') ?? '';
  for (const a of $$<HTMLAnchorElement>(`a[href^="${bookingUrl}"]`)) {
    const source = a.dataset.booking
      || (a.closest('.prose') ? 'Link in article text' : heading(a) ? `Link in "${heading(a)}"` : 'Link');
    const url = new URL(a.href);
    url.searchParams.set(bookingField, `${source} | ${location.pathname}`);
    a.href = url.toString();
  }
}

/* ---------- Links: other websites and email open in a new tab ---------- */
function initNewTabLinks() {
  for (const a of $$<HTMLAnchorElement>('a[href]')) {
    const url = new URL(a.href, location.href);
    const external = /^https?:$/.test(url.protocol) && url.origin !== location.origin;
    if (!external && url.protocol !== 'mailto:') continue;
    a.target = '_blank';
    const rel = new Set(a.rel.split(/\s+/).filter(Boolean));
    rel.add('noopener');
    a.rel = [...rel].join(' ');
  }
}

/* ---------- Boot ---------- */
// Before the reveals, so any extra review cards take part in them.
initReviews({ reduced });
initReveals();
initCases();
initButtons();
initStrings({ reduced });
initPageTransitions();

if (reduced || !loader) {
  $$<HTMLElement>('[data-hero-title]').forEach((el) => (el.style.visibility = 'visible'));
}
runLoader();
// Late images can shift the layout: re-measure, but never under the loader or the entrance.
window.addEventListener('load', () => { if (!root.classList.contains('is-loading')) ScrollTrigger.refresh(); });
