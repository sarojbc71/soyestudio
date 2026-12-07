import '../styles/main.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const EASE = 'expo.out';
gsap.defaults({ ease: EASE, duration: 0.9 });

/* ---------- Smooth scroll ---------- */
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  // In-page anchors go through Lenis so they glide too.
  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = $(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -80 });
      history.replaceState(null, '', id);
    })
  );
}

/* ---------- Page transitions ---------- */
const curtain = $('.curtain__panel');
function revealPage() {
  if (!curtain) return Promise.resolve();
  if (reduced) {
    curtain.parentElement.style.display = 'none';
    return Promise.resolve();
  }
  return new Promise((done) => {
    gsap.fromTo(curtain, { yPercent: 0 }, {
      yPercent: -100,
      duration: 1,
      ease: 'expo.inOut',
      delay: 0.05,
      onComplete: () => {
        curtain.parentElement.style.visibility = 'hidden';
        done();
      },
    });
    setTimeout(done, 520); // start the page entrance while the curtain is still lifting
  });
}

function isInternal(a) {
  if (!a || a.target === '_blank' || a.hasAttribute('download')) return false;
  const href = a.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return false;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return false;
  if (url.pathname === location.pathname && url.hash) return false;
  return true;
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!isInternal(a) || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  if (reduced || !curtain) return;
  e.preventDefault();
  const wrap = curtain.parentElement;
  wrap.style.visibility = 'visible';
  wrap.style.pointerEvents = 'auto';
  gsap.fromTo(curtain, { yPercent: 100 }, {
    yPercent: 0,
    duration: 0.6,
    ease: 'expo.inOut',
    onComplete: () => (window.location.href = a.href),
  });
});

// Coming back with the back button restores a page with the curtain down.
window.addEventListener('pageshow', (e) => {
  if (e.persisted && curtain) {
    gsap.set(curtain, { yPercent: -100 });
    curtain.parentElement.style.visibility = 'hidden';
    curtain.parentElement.style.pointerEvents = 'none';
  }
});

/* ---------- Header ---------- */
const header = $('[data-header]');
const page = document.body.dataset.page;
$$('[data-nav]').forEach((a) => {
  if (a.dataset.nav === page) a.setAttribute('aria-current', 'page');
});
let lastY = window.scrollY;
function onScrollHeader() {
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > 24);
  const menuOpen = header.classList.contains('menu-open');
  if (!menuOpen) header.classList.toggle('is-hidden', y > lastY && y > 400);
  lastY = y;
}
window.addEventListener('scroll', onScrollHeader, { passive: true });
onScrollHeader();

const toggle = $('[data-menu-toggle]');
const menu = $('[data-menu]');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  header.classList.toggle('menu-open', open);
  if (open) {
    menu.hidden = false;
    lenis?.stop();
    gsap.fromTo($$('li', menu), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.05 });
    $('a', menu)?.focus();
  } else {
    menu.hidden = true;
    lenis?.start();
  }
}
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

/* ---------- Kathmandu clock and year ---------- */
const clockFmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kathmandu', hour: '2-digit', minute: '2-digit' });
function tick() {
  const t = clockFmt.format(new Date());
  $$('[data-clock]').forEach((el) => (el.textContent = t));
}
tick();
setInterval(tick, 15000);
$$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---------- Text and element reveals ---------- */
function splitLines(el) {
  const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'line' });
  el.classList.add('is-split');
  return split.lines;
}

function setupReveals() {
  if (reduced) {
    $$('[data-split]').forEach((el) => el.classList.add('is-split'));
    return;
  }
  $$('[data-split]').forEach((el) => {
    const lines = splitLines(el);
    const inHero = el.closest('[data-hero]');
    gsap.set(lines, { yPercent: 105 });
    const play = () => gsap.to(lines, { yPercent: 0, duration: 1.1, stagger: 0.08, ease: 'expo.out' });
    if (inHero) el._play = play;
    else ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: play });
  });

  ScrollTrigger.batch($$('[data-reveal]').filter((el) => !el.closest('[data-hero]')), {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.06, overwrite: true }),
  });
}

function playHero() {
  const hero = $('[data-hero]');
  if (!hero) return;
  if (reduced) {
    $$('[data-reveal]', hero).forEach((el) => gsap.set(el, { opacity: 1, y: 0 }));
    return;
  }
  const tl = gsap.timeline();
  $$('[data-split]', hero).forEach((el, i) => tl.add(() => el._play?.(), i * 0.1));
  tl.to($$('[data-reveal]', hero), { opacity: 1, y: 0, duration: 1, stagger: 0.07 }, 0.25);
}

/* ---------- Counters ---------- */
function setupCounters() {
  $$('[data-count]').forEach((el) => {
    const end = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const fmt = (v) => Math.round(v).toLocaleString('en-US') + suffix;
    if (reduced) {
      el.textContent = fmt(end);
      return;
    }
    const obj = { v: 0 };
    el.textContent = fmt(0);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => gsap.to(obj, { v: end, duration: 2, ease: 'power3.out', onUpdate: () => (el.textContent = fmt(obj.v)) }),
    });
  });
}

/* ---------- Marquee that answers the scroll ---------- */
function setupMarquees() {
  $$('[data-marquee]').forEach((root) => {
    const track = $('.marquee__track', root);
    const group = $('.marquee__group', root);
    if (!track || !group) return;
    // Enough copies to cover wide screens.
    const copies = Math.max(2, Math.ceil((window.innerWidth * 2) / group.offsetWidth));
    for (let i = 1; i < copies; i++) {
      const c = group.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      track.appendChild(c);
    }
    if (reduced) return;
    const speed = parseFloat(root.dataset.speed || '40'); // px per second
    let x = 0;
    let dir = root.dataset.direction === 'right' ? 1 : -1;
    let boost = 0;
    const w = () => group.offsetWidth;
    ScrollTrigger.create({
      trigger: root,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        boost = Math.min(Math.abs(self.getVelocity()) / 40, 18);
        if (root.dataset.follow !== 'false') dir = self.direction === 1 ? -1 : 1;
      },
    });
    gsap.ticker.add((_, delta) => {
      boost *= 0.92;
      x += dir * (speed + boost * speed * 0.25) * (delta / 1000);
      const width = w();
      if (x <= -width) x += width;
      if (x > 0) x -= width;
      track.style.transform = `translate3d(${x}px,0,0)`;
    });
  });
}

/* ---------- Statement words light up as you read ---------- */
function setupWords() {
  $$('[data-words]').forEach((el) => {
    const split = SplitText.create(el, { type: 'words', wordsClass: 'word' });
    if (reduced) return;
    gsap.to(split.words, {
      opacity: 1,
      stagger: 0.1,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
    });
  });
}

/* ---------- Cursor label ---------- */
function setupCursor() {
  const cursor = $('[data-cursor-el]');
  if (!cursor || !finePointer) return;
  const label = $('.cursor__label', cursor);
  const xTo = gsap.quickTo(cursor, 'x', { duration: 0.5, ease: 'power3' });
  const yTo = gsap.quickTo(cursor, 'y', { duration: 0.5, ease: 'power3' });
  window.addEventListener('pointermove', (e) => {
    xTo(e.clientX);
    yTo(e.clientY);
  }, { passive: true });
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('[data-cursor]');
    if (t) {
      label.textContent = t.dataset.cursor;
      cursor.classList.add('is-active');
    }
  });
  document.addEventListener('pointerout', (e) => {
    const t = e.target.closest('[data-cursor]');
    if (t && !t.contains(e.relatedTarget)) cursor.classList.remove('is-active');
  });
}

/* ---------- Magnetic buttons, a few pixels only ---------- */
function setupMagnetic() {
  if (!finePointer || reduced) return;
  $$('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo(((e.clientX - r.left) / r.width - 0.5) * 8);
      yTo(((e.clientY - r.top) / r.height - 0.5) * 6);
    });
    el.addEventListener('pointerleave', () => {
      xTo(0);
      yTo(0);
    });
  });
}

/* ---------- Parallax inside image frames ---------- */
function setupParallax() {
  if (reduced) return;
  $$('[data-parallax]').forEach((img) => {
    gsap.fromTo(img, { yPercent: -8 }, {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
  $$('[data-clip]').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(12% 8% 12% 8% round 20px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 20px)',
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 35%', scrub: true },
    });
  });
}

/* ---------- FAQ with eased height ---------- */
function setupFaq() {
  $$('.faq-item').forEach((item) => {
    const summary = $('summary', item);
    const body = $('.faq-item__body', item);
    summary.addEventListener('click', (e) => {
      if (reduced) return;
      e.preventDefault();
      if (item.open) {
        gsap.to(body, { height: 0, duration: 0.4, ease: 'power3.inOut', onComplete: () => { item.open = false; gsap.set(body, { clearProps: 'height' }); ScrollTrigger.refresh(); } });
      } else {
        item.open = true;
        gsap.fromTo(body, { height: 0 }, { height: 'auto', duration: 0.5, ease: 'power3.out', onComplete: () => ScrollTrigger.refresh() });
      }
    });
  });
}

/* ---------- Home: selected work slides sideways ---------- */
function setupHorizontalWork() {
  const section = $('[data-hscroll]');
  if (!section || reduced) return;
  const track = $('.work__track', section);
  const bar = $('.work__bar span', section);
  const count = $('[data-work-count]', section);
  const cards = $$('.work-card:not(.work-card--end)', track);
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const distance = () => track.scrollWidth - window.innerWidth;
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        pin: true,
        start: 'top top',
        end: () => `+=${distance()}`,
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (bar) bar.style.transform = `scaleX(${self.progress})`;
          if (count) count.textContent = String(Math.min(cards.length, Math.floor(self.progress * cards.length) + 1)).padStart(2, '0');
        },
      },
    });
    cards.forEach((card) => {
      const img = $('img', card);
      gsap.fromTo(img, { xPercent: -6 }, {
        xPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
      });
    });
    return () => gsap.set(track, { clearProps: 'transform' });
  });
}

/* ---------- Home: service panels stack ---------- */
function setupStack() {
  const panels = $$('[data-stack] .service');
  if (!panels.length || reduced) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    panels.forEach((panel, i) => {
      const next = panels[i + 1];
      if (!next) return;
      gsap.to($('.service__panel', panel), {
        scale: 0.94,
        opacity: 0.5,
        ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true },
      });
    });
  });
  // The mini interfaces move a little once they are in view.
  $$('[data-mock-cursor]').forEach((c) => {
    gsap.fromTo(c, { x: 40, y: 50 }, { x: 0, y: 0, duration: 1.6, ease: 'power3.inOut', scrollTrigger: { trigger: c.closest('.service'), start: 'top 70%', once: true } });
  });
  $$('[data-ring]').forEach((ring) => {
    const len = 2 * Math.PI * 25;
    const val = parseFloat(ring.dataset.ring);
    gsap.fromTo(ring, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: len * (1 - val / 100), duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: ring.closest('.service') || ring, start: 'top 70%', once: true } });
  });
  $$('[data-type]').forEach((line, i) => {
    gsap.from(line, { opacity: 0, x: -8, duration: 0.5, delay: i * 0.08, scrollTrigger: { trigger: line.closest('.service') || line, start: 'top 70%', once: true } });
  });
}

/* ---------- Testimonials ---------- */
function setupQuotes() {
  const root = $('[data-quotes]');
  if (!root) return;
  const data = JSON.parse($('script[type="application/json"]', root).textContent);
  const quote = $('[data-quote-text]', root);
  const name = $('[data-quote-name]', root);
  const role = $('[data-quote-role]', root);
  const photo = $('[data-quote-photo]', root);
  const buttons = $$('[data-quote-index]', root);
  let index = 0;
  let timer = null;
  const DURATION = 9;

  function show(i, user = false) {
    index = (i + data.length) % data.length;
    const q = data[index];
    buttons.forEach((b, k) => b.setAttribute('aria-selected', String(k === index)));
    const swap = () => {
      quote.textContent = `“${q.text}”`;
      name.textContent = q.name;
      role.textContent = q.role;
      photo.src = q.photo.startsWith('/') ? import.meta.env.BASE_URL + q.photo.slice(1) : q.photo;
      photo.alt = q.name;
    };
    if (reduced) swap();
    else gsap.to([quote, photo.parentElement], { opacity: 0, y: -8, duration: 0.25, ease: 'power2.in', onComplete: () => { swap(); gsap.fromTo([quote, photo.parentElement], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.05 }); } });
    runBar(user);
  }
  function runBar() {
    timer?.kill();
    $$('.bar i', root).forEach((b) => gsap.set(b, { scaleX: 0 }));
    if (reduced) return;
    const bar = $('.bar i', buttons[index].parentElement);
    timer = gsap.to(bar, { scaleX: 1, duration: DURATION, ease: 'none', onComplete: () => show(index + 1) });
  }
  buttons.forEach((b, i) => b.addEventListener('click', () => show(i, true)));
  $('[data-quote-prev]', root)?.addEventListener('click', () => show(index - 1, true));
  $('[data-quote-next]', root)?.addEventListener('click', () => show(index + 1, true));
  ScrollTrigger.create({ trigger: root, start: 'top 80%', once: true, onEnter: () => runBar() });
  ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? timer?.resume() : timer?.pause()) });
}

/* ---------- Projects filter ---------- */
function setupFilter() {
  const grid = $('[data-project-grid]');
  if (!grid) return;
  const chips = $$('[data-filter]');
  const cards = $$('.project-card', grid);
  const empty = $('[data-empty]');
  function apply(id, animate = true) {
    const state = Flip.getState(cards);
    let shown = 0;
    cards.forEach((c) => {
      const match = id === 'all' || c.dataset.tags.split(' ').includes(id);
      c.hidden = !match;
      if (match) shown++;
      gsap.set(c, { opacity: 1, y: 0 });
    });
    if (empty) empty.hidden = shown > 0;
    chips.forEach((ch) => ch.setAttribute('aria-pressed', String(ch.dataset.filter === id)));
    if (animate && !reduced) {
      Flip.from(state, {
        duration: 0.7,
        ease: 'expo.out',
        absolute: true,
        scale: false,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.04 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.25 }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    }
    const url = new URL(location.href);
    if (id === 'all') url.searchParams.delete('filter');
    else url.searchParams.set('filter', id);
    history.replaceState(null, '', url);
  }
  chips.forEach((ch) => ch.addEventListener('click', () => apply(ch.dataset.filter)));
  const initial = new URLSearchParams(location.search).get('filter');
  if (initial && chips.some((c) => c.dataset.filter === initial)) apply(initial, false);
}

/* ---------- About: the climb ---------- */
function setupClimb() {
  const root = $('[data-climb]');
  if (!root) return;
  const steps = $$('.step', root);
  const path = $('.climb__path span', root);
  const num = $('[data-altitude]', root);
  const label = $('[data-altitude-label]', root);
  const bar = $('.climb__altimeter-bar span', root);
  const alts = steps.map((s) => parseFloat(s.dataset.alt));
  const max = 8849;
  const fmt = (v) => Math.round(v).toLocaleString('en-US');
  const obj = { v: alts[0] };

  ScrollTrigger.create({
    trigger: $('.climb__steps', root),
    start: 'top 60%',
    end: 'bottom 60%',
    scrub: true,
    onUpdate: (self) => {
      if (path) path.style.transform = `scaleY(${self.progress})`;
    },
  });
  steps.forEach((step, i) => {
    ScrollTrigger.create({
      trigger: step,
      start: 'top 60%',
      end: 'bottom 60%',
      onToggle: (self) => {
        if (!self.isActive && self.direction === -1 && i > 0) return;
        if (self.isActive) {
          steps.forEach((s, k) => s.classList.toggle('is-reached', k <= i));
          label.textContent = step.dataset.place;
          gsap.to(obj, { v: alts[i], duration: reduced ? 0 : 1.2, ease: 'power3.out', onUpdate: () => (num.textContent = fmt(obj.v)) });
          gsap.to(bar, { scaleX: alts[i] / max, duration: reduced ? 0 : 1.2, ease: 'power3.out' });
        }
      },
    });
  });
}

/* ---------- Case study: table of contents and before / after ---------- */
function setupCase() {
  const toc = $$('[data-toc] a');
  if (toc.length) {
    const map = new Map(toc.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          toc.forEach((a) => a.classList.remove('is-active'));
          map.get(e.target.id)?.classList.add('is-active');
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }
  $$('[data-compare]').forEach((root) => {
    const set = (clientX) => {
      const r = root.getBoundingClientRect();
      const p = Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100));
      root.style.setProperty('--pos', `${p}%`);
      range.value = Math.round(p);
    };
    const range = $('input[type="range"]', root);
    let dragging = false;
    root.addEventListener('pointerdown', (e) => { dragging = true; root.setPointerCapture(e.pointerId); set(e.clientX); });
    root.addEventListener('pointermove', (e) => dragging && set(e.clientX));
    root.addEventListener('pointerup', () => (dragging = false));
    range.addEventListener('input', () => root.style.setProperty('--pos', `${range.value}%`));
    if (!reduced) {
      const o = { p: 50 };
      gsap.fromTo(o, { p: 78 }, { p: 50, duration: 1.6, ease: 'power3.inOut', scrollTrigger: { trigger: root, start: 'top 70%', once: true }, onUpdate: () => root.style.setProperty('--pos', `${o.p}%`) });
    }
  });
}

/* ---------- Contact form ---------- */
// Until a form service is connected (Formspree, Web3Forms, a Cloudflare Worker), the form
// opens the visitor's mail app with the message filled in, so no enquiry is lost.
function setupForm() {
  const form = $('[data-contact-form]');
  if (!form) return;
  const status = $('[data-form-status]', form);
  if (new URLSearchParams(location.search).get('topic') === 'care') {
    const msg = $('[name="message"]', form);
    if (msg && !msg.value) msg.value = 'I’d like to subscribe to Website Care for my site: ';
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const endpoint = form.dataset.endpoint;
    const btn = $('button[type="submit"]', form);
    btn.disabled = true;
    status.dataset.state = '';
    status.textContent = 'Sending';
    try {
      if (endpoint) {
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        status.dataset.state = 'ok';
        status.textContent = `Thanks ${data.get('first_name')}, your message is on its way to us`;
      } else {
        const body = `${data.get('message') || ''}\n\n${data.get('first_name')} ${data.get('last_name') || ''}\n${data.get('email')}\nNewsletter: ${data.get('newsletter') ? 'yes' : 'no'}`;
        window.location.href = `mailto:info@soyestudio.com?subject=${encodeURIComponent('Project enquiry from ' + data.get('first_name'))}&body=${encodeURIComponent(body)}`;
        status.dataset.state = 'ok';
        status.textContent = 'Your mail app should open with the message ready to send';
      }
    } catch {
      status.textContent = 'Something went wrong. Email us at info@soyestudio.com';
    } finally {
      btn.disabled = false;
    }
  });
}

/* ---------- Footer wordmark rises ---------- */
function setupFooterWord() {
  const word = $('[data-footer-word]');
  if (!word || reduced) return;
  gsap.fromTo($$('span', word), { yPercent: 60, opacity: 0 }, {
    yPercent: 0,
    opacity: 1,
    stagger: 0.08,
    ease: 'expo.out',
    duration: 1.4,
    scrollTrigger: { trigger: word, start: 'top 95%', once: true },
  });
}

/* ---------- 3D and contour canvases, loaded only where they are used ---------- */
async function setupCanvases() {
  const hero = $('[data-terrain]');
  const maps = $$('[data-contours]');
  if (!hero && !maps.length) return;
  const { createTerrain, createContours } = await import('./terrain.js');
  try {
    if (hero) createTerrain(hero, { pin: $('[data-pin]'), mode: hero.dataset.terrain || 'hero', scrollEl: hero.closest('section') });
    maps.forEach((c, i) => createContours(c, { seed: parseFloat(c.dataset.seed || i + 1), strength: parseFloat(c.dataset.strength || '0.45') }));
  } catch (err) {
    // No WebGL: the page still reads, the canvases simply stay empty.
    console.warn('WebGL unavailable', err);
  }
}

/* ---------- Boot ---------- */
setupReveals();
setupCounters();
setupMarquees();
setupWords();
setupCursor();
setupMagnetic();
setupParallax();
setupFaq();
setupHorizontalWork();
setupStack();
setupQuotes();
setupFilter();
setupClimb();
setupCase();
setupForm();
setupFooterWord();
setupCanvases();

document.fonts?.ready.then(() => ScrollTrigger.refresh());
window.addEventListener('load', () => ScrollTrigger.refresh());
revealPage().then(playHero);
