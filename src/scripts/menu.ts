import { gsap } from 'gsap';

type Scroll = { stop: () => void; start: () => void; to: (t: string | HTMLElement | number) => void };

// The mobile menu: a full-height brand panel wipes down, then each link rises out of its own mask.
// Focus stays inside while it is open; Escape, the close button, a link or a tap below closes it.
export function initMenu({ scroll, reduced }: { scroll: Scroll; reduced: boolean }) {
  const menuEl = document.querySelector<HTMLElement>('[data-menu]');
  const openEl = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  const closeEl = document.querySelector<HTMLButtonElement>('[data-menu-close]');
  if (!menuEl || !openEl || !closeEl) return;
  const menu = menuEl, openBtn = openEl, closeBtn = closeEl;

  const panel = menu.querySelector<HTMLElement>('[data-menu-panel]')!;
  const items = menu.querySelectorAll('.menu__link');
  const foot = menu.querySelectorAll('[data-menu-foot], [data-menu-fade]');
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
    if (reduced) { gsap.set(panel, { clipPath: 'none' }); gsap.set([items, foot], { clearProps: 'all' }); }
    else {
      tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
        .fromTo(panel, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.7, ease: 'expo.inOut' })
        .fromTo(foot, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power1.out' }, 0.35)
        // Links rise from below their masks, with a slight tilt that settles as they land.
        .fromTo(items, { yPercent: 110, rotate: 3 }, { yPercent: 0, rotate: 0, duration: 1, stagger: 0.07, transformOrigin: '0% 100%' }, 0.4)
        .fromTo(menu.querySelector('[data-menu-foot]'), { y: 16 }, { y: 0, duration: 0.9 }, 0.6)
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
      .to(foot, { opacity: 0, duration: 0.3, ease: 'power2.in' }, 0)
      .to([...items].reverse(), { yPercent: -110, duration: 0.45, stagger: 0.04, ease: 'power3.in' }, 0)
      .fromTo(panel, { clipPath: 'inset(0 0 0% 0)' }, { clipPath: 'inset(0 0 100% 0)', duration: 0.6, ease: 'expo.inOut', immediateRender: false }, 0.3);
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
