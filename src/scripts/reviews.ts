import { gsap } from 'gsap';

// A deck of review cards. The top card flies off to the side it was thrown
// (by arrow, dot, keyboard or a drag) and the next one settles in from behind.
export function initReviews({ reduced }: { reduced: boolean }) {
  const section = document.querySelector<HTMLElement>('[data-reviews]');
  if (!section) return;
  const deck = section.querySelector<HTMLElement>('[data-deck]')!;
  const cards = [...section.querySelectorAll<HTMLElement>('[data-review]')];
  const dots = [...section.querySelectorAll<HTMLButtonElement>('[data-review-dot]')];
  const live = section.querySelector<HTMLElement>('[data-review-live]');
  const n = cards.length;
  let index = 0;
  let busy = false;

  const show = (i: number) => {
    cards.forEach((c, k) => {
      const on = k === i;
      c.classList.toggle('is-active', on);
      if (on) c.removeAttribute('aria-hidden'); else c.setAttribute('aria-hidden', 'true');
    });
    dots.forEach((d, k) => d.setAttribute('aria-selected', String(k === i)));
  };
  show(0);

  function go(to: number, dir: 1 | -1, fromX = 0) {
    if (busy || to === index) return;
    busy = true;
    const from = cards[index];
    const next = cards[(to + n) % n];
    index = (to + n) % n;
    if (live) live.textContent = `Review ${index + 1} of ${n}, from ${next.querySelector('.review__name')?.textContent}`;

    if (reduced) { show(index); busy = false; return; }
    next.classList.add('is-active');
    next.removeAttribute('aria-hidden');
    gsap.set(next, { zIndex: 1 });
    gsap.set(from, { zIndex: 2 });
    const tl = gsap.timeline({
      onComplete: () => { gsap.set([from, next], { clearProps: 'all' }); show(index); busy = false; },
    });
    tl.fromTo(from, { x: fromX }, { x: dir * 420 + fromX, y: -30, rotate: dir * 14, opacity: 0, duration: 0.7, ease: 'power3.in' }, 0)
      .fromTo(next, { scale: 0.92, y: 26, rotate: -dir * 3, opacity: 0.4 }, { scale: 1, y: 0, rotate: 0, opacity: 1, duration: 0.9, ease: 'expo.out' }, 0.25)
      .fromTo(next.querySelectorAll('.review__quote, .review__person'), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.06, ease: 'expo.out' }, 0.45);
  }

  const nextFn = () => go(index + 1, -1);
  const prevFn = () => go(index - 1, 1);
  section.querySelector('[data-review-next]')?.addEventListener('click', nextFn);
  section.querySelector('[data-review-prev]')?.addEventListener('click', prevFn);
  dots.forEach((d, i) => d.addEventListener('click', () => go(i, i > index ? -1 : 1)));
  deck.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); nextFn(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prevFn(); }
  });

  // Drag or swipe the top card.
  let startX = 0, dx = 0, dragging = false, pid = -1;
  deck.addEventListener('pointerdown', (e) => {
    if (busy || (e.target as HTMLElement).closest('a, button')) return;
    dragging = true; startX = e.clientX; dx = 0; pid = e.pointerId;
  });
  deck.addEventListener('pointermove', (e) => {
    if (!dragging || e.pointerId !== pid) return;
    dx = e.clientX - startX;
    if (Math.abs(dx) > 6 && !deck.hasPointerCapture(pid)) deck.setPointerCapture(pid);
    gsap.set(cards[index], { x: dx, rotate: dx / 30 });
  });
  const end = () => {
    if (!dragging) return;
    dragging = false;
    if (Math.abs(dx) > 80) {
      const dir = dx < 0 ? -1 : 1;
      const card = cards[index];
      gsap.set(card, { rotate: 0 });
      go(dir < 0 ? index + 1 : index - 1, dir, dx);
    } else {
      gsap.to(cards[index], { x: 0, rotate: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' });
    }
  };
  deck.addEventListener('pointerup', end);
  deck.addEventListener('pointercancel', end);
}
