import { gsap } from 'gsap';

type Scroll = { stop: () => void; start: () => void; to: (t: string | HTMLElement | number) => void };

// The mobile menu: a full-screen sheet that drops in, links rise one by one.
// Focus stays inside while it is open, and Escape, the close button or a link closes it.
export function initMenu({ scroll, reduced }: { scroll: Scroll; reduced: boolean }) {
  const menuEl = document.querySelector<HTMLElement>('[data-menu]');
  const openEl = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  const closeEl = document.querySelector<HTMLButtonElement>('[data-menu-close]');
  if (!menuEl || !openEl || !closeEl) return;
  const menu = menuEl, openBtn = openEl, closeBtn = closeEl;

  const items = menu.querySelectorAll('.menu__link > *');
  const foot = menu.querySelectorAll('.menu__foot > *');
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
    if (reduced) { gsap.set(menu, { clipPath: 'none' }); }
    else {
      tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
        .fromTo(menu, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'expo.inOut' })
        .fromTo(items, { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.025 }, 0.35)
        .fromTo(menu.querySelectorAll('.menu__item'), { borderBottomColor: 'transparent' }, { borderBottomColor: 'rgba(17,19,22,0.12)', duration: 0.6, stagger: 0.05 }, 0.4)
        .fromTo(foot, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.06 }, 0.5);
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
      .to(foot, { opacity: 0, duration: 0.2 })
      .to(menu, { clipPath: 'inset(0 0 100% 0)', duration: 0.7, ease: 'expo.inOut' }, 0.05);
  }

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', () => close());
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
