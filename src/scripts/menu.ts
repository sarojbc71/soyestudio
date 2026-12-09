import { gsap } from 'gsap';

type Scroll = { stop: () => void; start: () => void; to: (t: string | HTMLElement | number) => void };

// The mobile menu: a panel unrolls under the bar and the links rise one by one.
// Focus stays inside while it is open; Escape, the close button, a link or a tap below closes it.
export function initMenu({ scroll, reduced }: { scroll: Scroll; reduced: boolean }) {
  const menuEl = document.querySelector<HTMLElement>('[data-menu]');
  const openEl = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  const closeEl = document.querySelector<HTMLButtonElement>('[data-menu-close]');
  if (!menuEl || !openEl || !closeEl) return;
  const menu = menuEl, openBtn = openEl, closeBtn = closeEl;

  const panel = menu.querySelector<HTMLElement>('[data-menu-panel]')!;
  const items = menu.querySelectorAll('.menu__link');
  const foot = menu.querySelectorAll('.menu__cta');
  const bars = [...menu.querySelectorAll<HTMLElement>('[data-menu-bar]')];
  const BAR = 3.8; // half the hamburger's bar spacing (6px gap + 1.6px bar)
  let isOpen = false;
  let tl: gsap.core.Timeline | null = null;

  const focusables = () => [...menu.querySelectorAll<HTMLElement>('a[href]:not([tabindex="-1"]), button')];

  function open() {
    if (isOpen) return;
    isOpen = true;
    menu.hidden = false;
    document.documentElement.classList.add('menu-open');
    openBtn!.setAttribute('aria-expanded', 'true');
    scroll.stop();
    tl?.kill();
    if (reduced) { gsap.set(panel, { clipPath: 'none' }); }
    else {
      tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(panel, { clipPath: 'inset(0 0 100% 0 round 0 0 12px 12px)' }, { clipPath: 'inset(0 0 0% 0 round 0 0 12px 12px)', duration: 0.75, ease: 'power3.inOut' })
        .fromTo(items, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.07 }, 0.3)
        .fromTo(foot, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7 }, 0.5)
        // Hamburger to X: the two bars meet in the middle, then turn.
        .fromTo(bars, { y: (i) => (i ? BAR : -BAR), rotate: 0 }, { y: 0, duration: 0.22, ease: 'power2.in' }, 0)
        .to(bars, { rotate: (i) => (i ? -45 : 45), duration: 0.4, ease: 'back.out(1.7)' }, 0.22);
    }
    requestAnimationFrame(() => closeBtn!.focus());
  }

  function close(returnFocus = true, after?: () => void) {
    if (!isOpen) return;
    isOpen = false;
    openBtn!.setAttribute('aria-expanded', 'false');
    const done = () => {
      menu!.hidden = true;
      document.documentElement.classList.remove('menu-open');
      scroll.start();
      if (returnFocus) openBtn!.focus();
      after?.();
    };
    tl?.kill();
    if (reduced) return done();
    tl = gsap.timeline({ onComplete: done })
      // X back to the hamburger: the bars straighten, then part.
      .to(bars, { rotate: 0, duration: 0.25, ease: 'power2.in' }, 0)
      .to(bars, { y: (i) => (i ? BAR : -BAR), duration: 0.3, ease: 'power2.out' }, 0.25)
      .to(foot, { opacity: 0, y: 8, duration: 0.3, ease: 'power2.in' }, 0)
      .to([...items].reverse(), { yPercent: 60, opacity: 0, duration: 0.35, stagger: 0.04, ease: 'power2.in' }, 0)
      .fromTo(panel, { clipPath: 'inset(0 0 0% 0 round 0 0 12px 12px)' }, { clipPath: 'inset(0 0 100% 0 round 0 0 12px 12px)', duration: 0.65, ease: 'power3.inOut', immediateRender: false }, 0.2);
  }

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', () => close());
  menu.querySelector('[data-menu-scrim]')?.addEventListener('click', () => close());
  menu.querySelectorAll<HTMLAnchorElement>('[data-menu-link]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const target = id?.startsWith('#') ? document.querySelector<HTMLElement>(id) : null;
      if (!target) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      close(false, () => { scroll.to(target); history.replaceState(null, '', id); });
    }, { capture: true }),
  );
  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {
      const f = focusables();
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // Rotating to a wide screen closes the sheet.
  window.matchMedia('(min-width: 768px)').addEventListener('change', (m) => m.matches && close(false));
}
