import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { initMenu } from './menu';
import { initReviews } from './reviews';
import { initStrings } from './strings';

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

initMenu({ scroll, reduced });

/* ---------- Split headings into masked lines ---------- */
// autoSplit re-splits when fonts load or the width changes. Building the animation in
// onSplit lets GSAP carry its progress over to the new lines instead of snapping.
function split(el: HTMLElement, animate?: (lines: HTMLElement[]) => gsap.core.Animation) {
  const s = SplitText.create(el, {
    type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
    onSplit: animate ? (self) => animate(self.lines as HTMLElement[]) : undefined,
  });
  el.style.visibility = 'visible';
  return s;
}

/* ---------- Loader, then the hero ---------- */
const loader = $('[data-loader]');

// Everything the hero entrance moves starts hidden, so nothing shows at full strength
// under the lifting loader and then blinks out when the entrance begins.
const heroTargets = {
  fade: $$('[data-hero-fade]'),
  cases: $$('[data-case]'),
  pics: $$('[data-case-media] picture'),
};
if (!reduced && loader) {
  gsap.set(heroTargets.fade, { opacity: 0, y: 24 });
  gsap.set(heroTargets.cases, { opacity: 0, x: 60 });
  gsap.set(heroTargets.pics, { scale: 1.14 });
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
      lineTween = gsap.fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 1.3, stagger: 0.09, ease: 'expo.out', paused: true });
      lineTween.progress(progress);
      if (tl.isActive() || progress > 0) lineTween.play();
      return lineTween;
    });
  }
  tl.add(() => { lineTween?.play(0); }, 0)
    .to(heroTargets.fade, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.25)
    .to(heroTargets.cases, { opacity: 1, x: 0, duration: 1.4, stagger: 0.12 }, 0.35)
    .to(heroTargets.pics, { scale: 1, duration: 2 }, 0.35);
  return tl;
}

function runLoader(): Promise<void> {
  if (!loader) return Promise.resolve();
  if (reduced) { loader.remove(); return Promise.resolve(); }
  const quick = sessionStorage.getItem('soye-visited') === '1';
  sessionStorage.setItem('soye-visited', '1');
  scroll.stop();
  root.classList.add('is-loading');

  const count = $('[data-loader-count]', loader)!;
  const bar = $('[data-loader-bar]', loader)!;
  const chars = $$('.loader__char', loader);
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
  const minTime = quick ? 0.8 : 2;
  const t0 = performance.now();

  return new Promise((resolve) => {
    const intro = gsap.timeline();
    intro.to(chars, { y: 0, duration: quick ? 0.6 : 1, ease: 'expo.out', stagger: 0.035 });
    const tick = () => {
      // A steady count from 000 to 100 over a fixed time. If the page is not ready yet it rests
      // at 099, and only reaches 100 once fonts and the first image have loaded. It never goes back.
      const t = Math.min(1, (performance.now() - t0) / 1000 / minTime);
      const timed = 100 * (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      progress.v = Math.max(progress.v, Math.min(timed, target.v >= 100 ? 100 : 99));
      count.textContent = String(Math.floor(progress.v)).padStart(3, '0');
      bar.style.transform = `scaleX(${progress.v / 100})`;
      if (progress.v >= 100) {
        gsap.ticker.remove(tick);
        // Measure pins and split the headline now, while nothing is visible yet.
        ScrollTrigger.refresh();
        const hero = buildHero();
        const out = gsap.timeline({
          onComplete: () => { loader.remove(); root.classList.remove('is-loading'); header?.classList.toggle('is-scrolled', window.scrollY > 10); scroll.start(); resolve(); },
        });
        out.to(chars, { yPercent: -110, duration: 0.6, ease: 'expo.in', stagger: 0.02 }, 0.05)
          .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut' }, 0.45)
          .add(() => { hero.play(0); }, 0.8);
      }
    };
    gsap.ticker.add(tick);
    // Safety net: never hold the page longer than 4 seconds.
    setTimeout(() => { target.v = 100; }, 4000);
  });
}

/* ---------- Scroll reveals ---------- */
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
    gsap.from($$('[data-stagger-item]', group), {
      opacity: 0, y: 48, duration: 1.2, ease: 'expo.out', stagger: 0.1,
      scrollTrigger: { trigger: group, start: 'top 85%', once: true },
    });
  }
  // Images open like a blind as they arrive.
  for (const el of $$('[data-clip]')) {
    const img = $('img', el);
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      .fromTo(el, { clipPath: 'inset(18% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'expo.out' })
      .from(img, { scale: 1.2, duration: 1.8, ease: 'expo.out' }, 0);
  }
  // Rules draw from left to right.
  for (const el of $$('[data-rule]')) {
    gsap.from(el, { scaleX: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  }
  // Service icons draw their strokes.
  for (const el of $$('[data-draw]')) {
    const paths = $$<SVGPathElement>('path', el);
    paths.forEach((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
    });
    gsap.to(paths, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut', stagger: 0.12, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  }
}

/* ---------- Hero case studies: an endless marquee you can also drag ---------- */
function initCases() {
  const wrap = $('[data-cases]');
  const track = $('[data-cases-track]');
  if (!wrap || !track || reduced) return;
  root.classList.add('has-cases-marquee');
  // Two extra copies so the loop never shows a gap, whatever the screen width.
  const originals = $$('[data-case]', track);
  for (let k = 0; k < 2; k++) {
    for (const li of originals) {
      const c = li.cloneNode(true) as HTMLElement;
      c.setAttribute('aria-hidden', 'true');
      c.querySelectorAll('img').forEach((img) => { img.loading = 'lazy'; img.removeAttribute('fetchpriority'); });
      track.appendChild(c);
    }
  }
  const setWidth = () => {
    const first = originals[0], next = track.children[originals.length] as HTMLElement;
    return next.offsetLeft - first.offsetLeft;
  };
  let w = setWidth();
  window.addEventListener('resize', () => (w = setWidth()));

  const speed = window.innerWidth < 768 ? 0.5 : 0.7; // px per frame at 60fps
  let x = 0, v = 0, dragging = false, lastX = 0, lastT = 0, visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(wrap);

  track.addEventListener('dragstart', (e) => e.preventDefault());
  track.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    dragging = true; lastX = e.clientX; lastT = performance.now(); v = 0;
    track.setPointerCapture(e.pointerId);
    root.classList.add('is-dragging-cases');
  });
  track.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const now = performance.now(), dx = e.clientX - lastX;
    x += dx;
    v = (dx / Math.max(1, now - lastT)) * 16.67; // px per frame
    lastX = e.clientX; lastT = now;
  });
  const end = () => { dragging = false; root.classList.remove('is-dragging-cases'); };
  track.addEventListener('pointerup', end);
  track.addEventListener('pointercancel', end);

  gsap.ticker.add((_, dt) => {
    if (!visible && !dragging) return;
    const f = dt / 16.67;
    if (!dragging) {
      // Fling momentum eases back into the steady leftward drift.
      v += (-speed - v) * Math.min(1, 0.04 * f);
      x += v * f;
    }
    if (w > 0) { x = ((x % w) - w) % w; } // keep x in (-w, 0]
    track.style.transform = `translate3d(${x}px,0,0)`;
  });
}

/* ---------- Footer wordmark rises and a light sweeps across it ---------- */
function initWordmark() {
  const mark = $('[data-wordmark]');
  if (!mark || reduced) return;
  gsap.from(mark, { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: mark, start: 'top bottom', end: 'bottom bottom', scrub: true } });
  const shine = $('[data-wordmark-shine]', mark);
  if (shine) gsap.fromTo(shine, { attr: { x: -300 } }, { attr: { x: 1306 }, duration: 3.2, ease: 'power2.inOut', repeat: -1, repeatDelay: 2.5 });
}

/* ---------- Cursor, magnetic buttons and card light (fine pointers only) ---------- */
function initPointer() {
  if (!finePointer || reduced) return;
  const cursor = $('[data-cursor]');
  if (cursor) {
    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' });
    window.addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); cursor.classList.add('is-visible'); }, { passive: true });
    document.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'));
    document.addEventListener('pointerover', (e) => {
      const t = e.target as HTMLElement;
      const link = t.closest('a, button');
      const dark = t.closest('.on-dark');
      cursor.classList.toggle('is-link', !!link);
      cursor.classList.toggle('is-hidden', !!dark);
    });
  }
  for (const el of $$('[data-magnetic]')) {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.3);
      yTo((e.clientY - r.top - r.height / 2) * 0.4);
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  }
}

/* ---------- Boot ---------- */
initReveals();
initCases();
initWordmark();
initPointer();
initReviews({ reduced });
initStrings({ reduced });

if (reduced || !loader) {
  $$<HTMLElement>('[data-hero-title]').forEach((el) => (el.style.visibility = 'visible'));
}
runLoader();
// Late images can shift the layout: re-measure, but never under the loader or the entrance.
window.addEventListener('load', () => { if (!root.classList.contains('is-loading')) ScrollTrigger.refresh(); });
