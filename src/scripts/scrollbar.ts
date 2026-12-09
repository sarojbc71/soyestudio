// A thin floating scrollbar. The browser's own bar is hidden (see global.css), so it never takes
// width and the page cannot shift when the loader unlocks scrolling. This one floats over the
// right edge, shows while the page moves or the pointer is near it, and fades out shortly after.
// It can be dragged; wheel, keys and touch scroll as usual.
export function initScrollbar({ jump }: { jump: (y: number) => void }) {
  const bar = document.createElement('div');
  bar.className = 'sbar';
  bar.setAttribute('aria-hidden', 'true');
  const thumb = document.createElement('div');
  thumb.className = 'sbar__thumb';
  bar.appendChild(thumb);
  document.body.appendChild(bar);

  const doc = document.documentElement;
  const HIDE_AFTER = 1200;
  let hideTimer = 0;
  let dragging = false;
  let hovering = false;
  let thumbH = 0;

  const show = () => {
    bar.classList.add('is-visible');
    window.clearTimeout(hideTimer);
    if (!dragging && !hovering) hideTimer = window.setTimeout(() => bar.classList.remove('is-visible'), HIDE_AFTER);
  };

  const layout = () => {
    const view = window.innerHeight, total = doc.scrollHeight;
    const track = bar.clientHeight;
    bar.classList.toggle('is-off', total <= view + 1);
    thumbH = Math.max(40, (view / total) * track);
    thumb.style.height = `${thumbH}px`;
    const max = total - view;
    const p = max > 0 ? window.scrollY / max : 0;
    thumb.style.transform = `translate3d(0, ${p * (track - thumbH)}px, 0)`;
  };

  // Smooth scrolling settles with a long tail of sub-pixel moves; only real movement keeps it awake.
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    layout();
    const y = window.scrollY;
    if (Math.abs(y - lastY) >= 2 && !doc.classList.contains('is-loading')) show();
    lastY = y;
  }, { passive: true });
  window.addEventListener('resize', layout);
  new ResizeObserver(layout).observe(document.body);

  // Near the right edge the bar wakes up, so it can be found and dragged.
  window.addEventListener('pointermove', (e) => {
    const near = e.pointerType === 'mouse' && window.innerWidth - e.clientX < 16;
    if (near !== hovering) { hovering = near; show(); }
  }, { passive: true });

  let startY = 0, startScroll = 0;
  thumb.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    dragging = true;
    startY = e.clientY; startScroll = window.scrollY;
    thumb.setPointerCapture(e.pointerId);
    bar.classList.add('is-dragging');
    show();
  });
  thumb.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const max = doc.scrollHeight - window.innerHeight;
    const room = bar.clientHeight - thumbH;
    if (room <= 0) return;
    jump(Math.min(max, Math.max(0, startScroll + ((e.clientY - startY) / room) * max)));
  });
  const end = () => { if (!dragging) return; dragging = false; bar.classList.remove('is-dragging'); show(); };
  thumb.addEventListener('pointerup', end);
  thumb.addEventListener('pointercancel', end);

  layout();
}
