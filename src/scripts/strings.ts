import { ScrollTrigger } from 'gsap/ScrollTrigger';
import lines from '../data/cta-lines.json';

// The CTA's flow lines, played like guitar strings.
// Each line is a chain of points held at both ends. A 1D wave equation moves them:
// pluck one and the ripple runs to the ends, reflects, and rings out slowly.
// Desktop: the cursor plucks any string it crosses. Touch screens get a calmer
// version: the lines swell slowly like water, and a soft ripple spreads through them
// when the panel scrolls into view or is tapped.

type Str = {
  baseY: Float32Array; // resting y per node, in CSS px
  u: Float32Array;     // displacement
  v: Float32Array;     // velocity
  alpha: number;       // resting opacity from the design
  glow: number;        // brightens while ringing
};

const NODES = 72;
const X0 = lines[0].x0, X1 = lines[0].x0 + (lines[0].n - 1) * lines[0].dx;

export function initStrings({ reduced }: { reduced: boolean }) {
  const panel = document.querySelector<HTMLElement>('[data-cta]');
  const canvas = panel?.querySelector<HTMLCanvasElement>('[data-strings]');
  if (!panel || !canvas || reduced) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const touch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  let W = 0, H = 0, dpr = 1;
  let strings: Str[] = [];
  let running = false;
  let inView = false;

  // Sample a design line at a 0..1 position across the panel.
  const sample = (ys: number[], t: number) => {
    const x = X0 + t * (X1 - X0);
    const f = (x - X0) / lines[0].dx;
    const i = Math.min(ys.length - 2, Math.max(0, Math.floor(f)));
    const k = f - i;
    return ys[i] * (1 - k) + ys[i + 1] * k;
  };

  function build() {
    const r = panel!.getBoundingClientRect();
    W = r.width; H = r.height;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas!.width = Math.round(W * dpr);
    canvas!.height = Math.round(H * dpr);
    // As in the design: the lines sit in the lower part of the panel (they start 162px down a
    // 421px panel and run off the bottom), scaled with the panel width on smaller screens.
    const scale = Math.min(1, Math.max(0.6, W / 1360));
    const top = H - (421 - 162) * scale;
    const old = strings;
    strings = lines.map((l, s) => {
      const baseY = new Float32Array(NODES);
      for (let i = 0; i < NODES; i++) baseY[i] = top + sample(l.y, i / (NODES - 1)) * scale;
      return {
        baseY,
        u: old[s]?.u ?? new Float32Array(NODES),
        v: old[s]?.v ?? new Float32Array(NODES),
        alpha: l.o * 0.75, // the design's line opacity, with the group at 75%
        glow: 0,
      };
    });
    draw();
  }

  const nodeX = (i: number) => (i / (NODES - 1)) * (W * 1.06) - W * 0.03;

  function yAt(s: Str, x: number) {
    const f = ((x + W * 0.03) / (W * 1.06)) * (NODES - 1);
    const i = Math.min(NODES - 2, Math.max(0, Math.floor(f)));
    const k = f - i;
    return (s.baseY[i] + s.u[i]) * (1 - k) + (s.baseY[i + 1] + s.u[i + 1]) * k;
  }

  // Give a string a kick around x, shaped like a finger, not a needle.
  function pluck(s: Str, x: number, amount: number) {
    const f = ((x + W * 0.03) / (W * 1.06)) * (NODES - 1);
    const width = 7;
    for (let i = 1; i < NODES - 1; i++) {
      const d = (i - f) / width;
      s.v[i] += amount * Math.exp(-d * d);
    }
    s.glow = Math.min(1, s.glow + Math.abs(amount) / 10);
    start();
  }

  function step() {
    const k = 0.42;     // tension: how fast the wave travels
    const damp = 0.018; // how long a string rings: short, so it settles quickly
    let energy = 0;
    for (const s of strings) {
      const { u, v } = s;
      for (let sub = 0; sub < 3; sub++) {
        for (let i = 1; i < NODES - 1; i++) v[i] += k * (u[i - 1] + u[i + 1] - 2 * u[i]) - damp * v[i];
        for (let i = 1; i < NODES - 1; i++) { u[i] += v[i]; if (u[i] > 6) u[i] = 6; else if (u[i] < -6) u[i] = -6; }
      }
      for (let i = 1; i < NODES - 1; i++) energy += u[i] * u[i] + v[i] * v[i];
      s.glow *= 0.965;
    }
    return energy;
  }

  function draw() {
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx!.clearRect(0, 0, W, H);
    ctx!.lineCap = 'round';
    const t = performance.now() / 1000;
    strings.forEach((s, si) => {
      ctx!.beginPath();
      let px = nodeX(0), py = s.baseY[0] + s.u[0] + water(si, px, s.baseY[0], t);
      ctx!.moveTo(px, py);
      for (let i = 1; i < NODES; i++) {
        const x = nodeX(i), y = s.baseY[i] + s.u[i] + water(si, x, s.baseY[i], t);
        ctx!.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2);
        px = x; py = y;
      }
      ctx!.lineTo(px, py);
      ctx!.strokeStyle = `rgba(255,255,255,${Math.min(0.4, s.alpha + s.glow * 0.12)})`;
      ctx!.lineWidth = 1 + s.glow * 0.2;
      ctx!.stroke();
    });
  }

  // Touch screens get water instead of strings: a slow swell along every line,
  // and soft rings that spread out from a point and fade, a few pixels high at most.
  type Ring = { x: number; y: number; t0: number; amp: number };
  let rings: Ring[] = [];
  function water(si: number, x: number, y: number, t: number) {
    if (!touch) return 0;
    let d = 0.6 * Math.sin(x * 0.01 + t * 0.5 + si * 0.55) + 0.25 * Math.sin(x * 0.022 - t * 0.35 + si * 1.3);
    for (const r of rings) {
      const age = t - r.t0;
      const dist = Math.hypot(x - r.x, y - r.y);
      const front = age * 120; // px per second
      const band = (dist - front) / 70;
      d += r.amp * Math.sin((dist - front) * 0.07) * Math.exp(-band * band) * Math.exp(-age / 1.2);
    }
    return d;
  }
  function ripple(x: number, y: number, amp: number) {
    const t = performance.now() / 1000;
    rings = rings.filter((r) => t - r.t0 < 5).concat({ x, y, t0: t, amp });
    start();
  }

  let lastFrame = 0;
  function loop(now: number) {
    if (!inView) { running = false; return; }
    if (touch) {
      if (now - lastFrame >= 32) { lastFrame = now; draw(); }
      requestAnimationFrame(loop);
      return;
    }
    const e = step();
    draw();
    if (e < 0.02 && !hovering) { running = false; return; }
    requestAnimationFrame(loop);
  }
  function start() {
    if (running || !inView) return;
    running = true;
    requestAnimationFrame(loop);
  }

  // Pointer crossings pluck the strings, in the direction of travel.
  let hovering = false;
  let last: { x: number; y: number; t: number } | null = null;
  function onMove(e: PointerEvent) {
    const r = panel!.getBoundingClientRect();
    const p = { x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() };
    if (last) {
      const dt = Math.max(8, p.t - last.t);
      const vy = (p.y - last.y) / dt * 16;
      for (const s of strings) {
        const a = last.y - yAt(s, last.x);
        const b = p.y - yAt(s, p.x);
        if ((a < 0 && b >= 0) || (a > 0 && b <= 0)) {
          const amt = Math.max(-1.6, Math.min(1.6, vy * 0.15 + Math.sign(vy || 1) * 0.5));
          pluck(s, p.x, amt);
        }
      }
    }
    last = p;
  }

  // Touch: one gentle ripple from the middle each time the panel comes into view.
  let rippled = 0;
  function enterRipple() {
    const now = performance.now();
    if (now - rippled < 2500) return;
    rippled = now;
    ripple(W / 2, H * 0.55, 2);
  }

  build();
  panel.classList.add('has-strings');
  new ResizeObserver(() => build()).observe(panel);
  new IntersectionObserver(([en]) => { inView = en.isIntersecting; if (inView) start(); }, { threshold: 0 }).observe(panel);

  if (!touch) {
    panel.addEventListener('pointerenter', (e) => { hovering = true; last = null; onMove(e); start(); });
    panel.addEventListener('pointermove', onMove, { passive: true });
    panel.addEventListener('pointerleave', () => { hovering = false; last = null; });
  } else {
    ScrollTrigger.create({ trigger: panel, start: 'top 75%', end: 'bottom 25%', onEnter: enterRipple, onEnterBack: enterRipple });
    // A tap drops a smaller ripple where the finger lands.
    panel.addEventListener('pointerdown', (e) => {
      const r = panel.getBoundingClientRect();
      ripple(e.clientX - r.left, e.clientY - r.top, 1.5);
    });
  }
}
