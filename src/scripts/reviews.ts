import { gsap } from 'gsap';

// An endless reviews slider. Each card is moved on its own: once it has left one side it goes
// round to the other, so there is no first or last review. Without this script the reviews are
// a plain sideways-scrolling list.
export function initReviews({ reduced }: { reduced: boolean }) {
  const section = document.querySelector<HTMLElement>('[data-reviews]');
  const track = section?.querySelector<HTMLElement>('[data-review-track]');
  if (!section || !track) return;
  let cards = [...track.querySelectorAll<HTMLElement>('[data-review]')];
  if (cards.length < 2) return;
  const count = cards.length;

  // The author photos sit off screen, so they would only load once their card slides in.
  // Fetch them when the page has finished loading and the browser is idle.
  const loadPhotos = () => {
    const idle = window.requestIdleCallback ?? ((fn: () => void) => window.setTimeout(fn, 300));
    idle(() => track.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; }));
  };
  if (document.readyState === 'complete') loadPhotos();
  else window.addEventListener('load', loadPhotos, { once: true });

  track.scrollLeft = 0;
  track.classList.add('is-loop');

  let step = 0; // one card and one gap
  let pos = 0; // how far the row has moved, in px; grows without end in either direction
  let target = 0; // the review resting at the left edge, counted the same way
  let left = 1; // how many cards fit in the margin left of the first one
  let reach = 0; // the furthest the row has been moved
  let back = false; // it has been moved backwards
  let tween: gsap.core.Tween | null = null;

  const render = () => {
    const total = step * cards.length;
    reach = Math.max(reach, Math.abs(pos));
    if (pos < -0.5) back = true;
    // Nothing shows to the left of the first review until the row has been moved.
    const from = -(back ? left * step : Math.min(left * step, reach)) - 0.5;
    cards.forEach((card, i) => {
      const x = gsap.utils.wrap(from, from + total, i * step - pos);
      gsap.set(card, { x: x - i * step });
      // The review that appears on the left at the first move back fades in.
      gsap.set(card.firstElementChild, { opacity: x < -0.5 && back ? Math.min(1, reach / 160) : 1 });
    });
  };

  const measure = () => {
    step = cards[1].offsetLeft - cards[0].offsetLeft;
    // A very wide screen needs a second set of cards to fill the row. It is hidden from screen readers.
    const edge = parseFloat(getComputedStyle(track).paddingLeft);
    left = Math.ceil(edge / step);
    while (step * (cards.length - left) < window.innerWidth - edge) {
      const copies = cards.slice(0, count).map((c) => {
        const copy = c.cloneNode(true) as HTMLElement;
        copy.removeAttribute('style');
        copy.setAttribute('aria-hidden', 'true');
        track.append(copy);
        return copy;
      });
      cards = cards.concat(copies);
    }
    tween?.kill(); tween = null;
    pos = target * step;
    render();
  };

  const moveTo = (index: number) => {
    target = index;
    tween?.kill();
    if (reduced) { pos = target * step; render(); return; }
    const state = { x: pos };
    tween = gsap.to(state, {
      x: target * step, duration: 0.9, ease: 'power3.out',
      onUpdate: () => { pos = state.x; render(); },
      onComplete: () => { tween = null; },
    });
  };

  measure();
  let width = window.innerWidth;
  window.addEventListener('resize', () => {
    // Phones fire this when the address bar hides; only a new width changes the cards.
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    measure();
  });

  section.querySelector('[data-review-next]')?.addEventListener('click', () => moveTo(target + 1));
  section.querySelector('[data-review-prev]')?.addEventListener('click', () => moveTo(target - 1));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); moveTo(target + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); moveTo(target - 1); }
  });

  // Swipe or drag. The row follows the pointer, then settles on the nearest review; a quick
  // flick carries it further.
  let pid = -1, startX = 0, startPos = 0, lastX = 0, lastT = 0, speed = 0, dragged = false;
  track.addEventListener('dragstart', (e) => e.preventDefault());
  track.addEventListener('pointerdown', (e) => {
    if (pid !== -1 || (e.pointerType === 'mouse' && e.button !== 0)) return;
    tween?.kill(); tween = null;
    pid = e.pointerId; startX = lastX = e.clientX; startPos = pos; lastT = e.timeStamp; speed = 0; dragged = false;
    track.setPointerCapture(pid);
    track.classList.add('is-dragging');
  });
  track.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pid) return;
    const dt = Math.max(1, e.timeStamp - lastT);
    speed = 0.7 * ((lastX - e.clientX) / dt) + 0.3 * speed;
    lastX = e.clientX; lastT = e.timeStamp;
    if (!dragged && Math.abs(e.clientX - startX) < 3) return;
    dragged = true;
    pos = startPos + startX - e.clientX;
    render();
  });
  const release = (e: PointerEvent) => {
    if (e.pointerId !== pid) return;
    pid = -1;
    track.classList.remove('is-dragging');
    const dx = startX - lastX;
    if (e.timeStamp - lastT > 80) speed = 0; // held still before letting go
    let next = Math.round((pos + speed * 200) / step);
    const from = Math.round(startPos / step);
    // A short pull already counts as one review.
    if (next === from && Math.abs(dx) > 40) next = from + Math.sign(dx);
    moveTo(next);
  };
  track.addEventListener('pointerup', release);
  track.addEventListener('pointercancel', release);

  // Sideways scrolling on a trackpad.
  let settle = 0;
  track.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    tween?.kill(); tween = null;
    pos += e.deltaX;
    render();
    window.clearTimeout(settle);
    settle = window.setTimeout(() => moveTo(Math.round(pos / step)), 140);
  }, { passive: false });
}
