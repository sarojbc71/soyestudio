import { gsap } from 'gsap';

// The reviews are a plain sideways-scrolling list. This adds the arrows and dragging with a mouse;
// swiping, trackpads and the keyboard work on their own.
export function initReviews({ reduced }: { reduced: boolean }) {
  const section = document.querySelector<HTMLElement>('[data-reviews]');
  const track = section?.querySelector<HTMLElement>('[data-review-track]');
  if (!section || !track) return;
  const cards = [...track.querySelectorAll<HTMLElement>('[data-review]')];
  const arrows = section.querySelector<HTMLElement>('[data-review-arrows]')!;
  let tween: gsap.core.Tween | null = null;

  const end = () => track.scrollWidth - track.clientWidth;
  // Where the list can rest: each card at the left edge, as far as the list can scroll.
  const stops = () => {
    const max = end();
    return [...new Set(cards.map((c) => Math.min(max, Math.round(c.offsetLeft - cards[0].offsetLeft))))];
  };
  const nearest = (x: number, list = stops()) =>
    list.reduce((best, s, i) => (Math.abs(s - x) < Math.abs(list[best] - x) ? i : best), 0);

  const settle = () => { tween = null; track.classList.remove('is-moving'); };
  const moveTo = (x: number) => {
    tween?.kill();
    if (reduced) { track.scrollLeft = x; settle(); return; }
    // Snapping is off while the arrows move the list, so the two never pull against each other.
    track.classList.add('is-moving');
    const pos = { x: track.scrollLeft };
    tween = gsap.to(pos, { x, duration: 0.9, ease: 'power3.out', onUpdate: () => { track.scrollLeft = pos.x; }, onComplete: settle });
  };

  let target = 0;
  track.addEventListener('scroll', () => { if (!tween && !dragging) target = nearest(track.scrollLeft); }, { passive: true });
  // After the last review the next arrow goes back to the first, and the other way round.
  const step = (dir: 1 | -1) => {
    const list = stops();
    target = (target + dir + list.length) % list.length;
    moveTo(list[target]);
  };
  section.querySelector('[data-review-next]')?.addEventListener('click', () => step(1));
  section.querySelector('[data-review-prev]')?.addEventListener('click', () => step(-1));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });

  // No arrows when every review already fits on the screen.
  const measure = () => {
    const scrolls = end() > 1;
    arrows.hidden = !scrolls;
    track.classList.toggle('can-drag', scrolls);
  };
  measure();
  window.addEventListener('resize', () => { measure(); if (!tween) target = nearest(track.scrollLeft); });

  // Drag with a mouse. Touch keeps the browser's own swipe.
  let dragging = false, startX = 0, startLeft = 0, pid = -1;
  track.addEventListener('dragstart', (e) => e.preventDefault());
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || end() <= 1) return;
    tween?.kill(); tween = null;
    dragging = true; pid = e.pointerId; startX = e.clientX; startLeft = track.scrollLeft;
    track.classList.add('is-moving', 'is-dragging');
    track.setPointerCapture(pid);
  });
  track.addEventListener('pointermove', (e) => {
    if (dragging && e.pointerId === pid) track.scrollLeft = startLeft - (e.clientX - startX);
  });
  const release = (e: PointerEvent) => {
    if (!dragging || e.pointerId !== pid) return;
    dragging = false;
    track.classList.remove('is-dragging');
    const dx = e.clientX - startX;
    const list = stops();
    const from = nearest(startLeft, list);
    // A short pull already counts as moving on by one card.
    const near = nearest(track.scrollLeft, list);
    target = near === from && Math.abs(dx) > 60 ? Math.max(0, Math.min(list.length - 1, from + (dx < 0 ? 1 : -1))) : near;
    moveTo(list[target]);
  };
  track.addEventListener('pointerup', release);
  track.addEventListener('pointercancel', release);
}
