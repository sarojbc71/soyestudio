// The hero moment: a Himalayan ridge drawn as contour lines, lit at first light.
// Plus a flat topographic map version for page heroes and the call to action,
// where the lines bend around the cursor.
import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  OrthographicCamera,
  PlaneGeometry,
  ShaderMaterial,
  Mesh,
  Vector2,
  Vector3,
  Color,
} from 'three';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = window.matchMedia('(pointer: coarse)').matches;

// Simplex noise by Ian McEwan and Stefan Gustavson (Ashima Arts), MIT.
const NOISE = /* glsl */ `
vec3 permute(vec3 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
float ridged(vec2 p){
  float sum = 0.0, amp = 0.5, freq = 1.0, prev = 1.0;
  for (int i = 0; i < 5; i++) {
    float n = 1.0 - abs(snoise(p * freq));
    n *= n;
    sum += n * amp * prev;
    prev = n;
    freq *= 2.03;
    amp *= 0.5;
  }
  return sum;
}
float fbm(vec2 p){
  float sum = 0.0, amp = 0.5;
  for (int i = 0; i < 4; i++) { sum += snoise(p) * amp; p *= 2.02; amp *= 0.5; }
  return sum;
}
`;

const BG = new Color('#0b0d12');

/* ------------------------------------------------------------------ */
/* Hero terrain, perspective                                           */
/* ------------------------------------------------------------------ */

export function createTerrain(canvas, { pin, mode = 'hero', scrollEl } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setClearColor(BG, 1);
  const scene = new Scene();
  const camera = new PerspectiveCamera(42, 1, 0.1, 80);

  const lowPower = coarse || window.innerWidth < 720;
  const geo = new PlaneGeometry(30, 22, lowPower ? 220 : 420, lowPower ? 160 : 300);
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, 0, -6);

  // Kathmandu sits in a flat valley on the right, the range rises behind it.
  const valley = mode === 'lost' ? new Vector2(0.4, -1.2) : new Vector2(2.6, -1.4);

  const uniforms = {
    uTime: { value: 0 },
    uRise: { value: reduced ? 1 : 0 },
    uValley: { value: valley },
    uLight: { value: new Vector3(0.65, 0.42, -0.35).normalize() },
    uBg: { value: BG },
    uLine: { value: new Color('#a3a9b8') },
    uSnow: { value: new Color('#f4f1ea') },
    uGlow: { value: new Color('#f1b98a') },
    uAccent: { value: new Color('#45b36a') },
    uDensity: { value: 5.0 },
    uSeed: { value: mode === 'lost' ? new Vector2(11.3, 4.1) : new Vector2(3.1, 1.7) },
  };

  const material = new ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      uniform float uRise;
      uniform vec2 uValley;
      uniform vec2 uSeed;
      varying float vH;
      varying vec3 vPos;
      varying float vDist;
      ${NOISE}
      float heightAt(vec2 p){
        float back = smoothstep(1.5, -8.0, p.y);
        float side = mix(0.14, 1.0, smoothstep(-7.0, 4.0, p.x));
        float range = ridged(p * vec2(0.05, 0.075) + uSeed);
        float hills = fbm(p * 0.28 + uSeed.yx) * 0.3;
        vec2 d = p - uValley;
        float bowl = 1.0 - exp(-dot(d, d) * 0.22);
        float h = (pow(range, 1.35) * (0.45 + 9.0 * back * back) * side + hills * side) * bowl;
        return max(h, 0.0) * uRise;
      }
      void main(){
        vec3 p = position;
        p.y = heightAt(p.xz);
        vH = p.y;
        vPos = p;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vDist = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uLight;
      uniform vec3 uBg;
      uniform vec3 uLine;
      uniform vec3 uSnow;
      uniform vec3 uGlow;
      uniform float uDensity;
      uniform float uTime;
      uniform float uRise;
      varying float vH;
      varying vec3 vPos;
      varying float vDist;
      void main(){
        vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
        float lit = clamp(dot(n, uLight), 0.0, 1.0);
        float alt = clamp(vH / 6.0, 0.0, 1.0);

        // Contour lines, every fifth one is an index line.
        float s = vH * uDensity;
        float w = fwidth(s);
        float line = 1.0 - smoothstep(0.0, w * 1.15, abs(fract(s - 0.5) - 0.5));
        float s5 = s / 5.0;
        float w5 = fwidth(s5);
        float index = 1.0 - smoothstep(0.0, w5 * 1.6, abs(fract(s5 - 0.5) - 0.5));

        // Dark ground with soft relief shading.
        vec3 ground = uBg + vec3(0.045, 0.05, 0.066) * (0.15 + lit * 1.4) * (0.25 + alt * 1.4);

        // Snow and first light on the high faces that turn toward the sun.
        float snowCap = smoothstep(0.5, 0.95, alt) * smoothstep(0.15, 0.7, lit);
        vec3 ink = mix(uLine * 0.55, uSnow, smoothstep(0.25, 1.0, alt));
        ink = mix(ink, uGlow, snowCap * 0.85);
        float sweep = 0.5 + 0.5 * sin(vPos.x * 0.35 - uTime * 0.25);
        float strength = line * (0.2 + 0.65 * alt + 0.3 * lit) + index * (0.3 + 0.4 * alt);
        strength *= 0.85 + 0.15 * sweep;

        vec3 col = ground + snowCap * uGlow * 0.16;
        col = mix(col, ink, clamp(strength, 0.0, 1.0));

        // Valley floor stays calm, distance fades into the night.
        float floorMask = 1.0 - smoothstep(0.0, 0.08, vH);
        col = mix(col, uBg + vec3(0.012), floorMask * 0.85);
        float fog = smoothstep(14.0, 34.0, vDist);
        col = mix(col, uBg, fog);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const mesh = new Mesh(geo, material);
  scene.add(mesh);

  const pinWorld = new Vector3(valley.x, 0, valley.y);
  const tmp = new Vector3();
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let scrollP = 0;
  let width = 0;
  let height = 0;
  let visible = true;
  let raf = 0;
  let start = performance.now();

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, lowPower ? 1.5 : 1.75));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Keep the ridge framed on tall phones.
    camera.fov = camera.aspect < 0.8 ? 58 : 42;
    camera.updateProjectionMatrix();
  }

  function onPointer(e) {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  }

  function onScroll() {
    if (!scrollEl) return;
    const r = scrollEl.getBoundingClientRect();
    scrollP = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
  }

  const ease = (t) => 1 - Math.pow(1 - t, 3);

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    const t = (now - start) / 1000;
    uniforms.uTime.value = reduced ? 0 : t;
    if (!reduced) uniforms.uRise.value = ease(Math.min(1, t / 2.6));

    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;

    // Reach new heights: scrolling lifts the camera above the range.
    const lift = ease(scrollP);
    const drift = reduced ? 0 : Math.sin(t * 0.08) * 0.35;
    const narrow = camera.aspect < 0.8;
    camera.position.set(
      (narrow ? 1.6 : 0) + pointer.x * 0.5 + drift,
      2.4 + lift * 3.4 - pointer.y * 0.18,
      7.4 - lift * 2.6
    );
    camera.lookAt((narrow ? 1.8 : 0.4) + pointer.x * 0.3, (narrow ? 3.4 : 1.6) - lift * 0.8, -6);

    uniforms.uLight.value.set(0.65 + pointer.x * 0.12, 0.42, -0.35).normalize();
    renderer.render(scene, camera);

    if (pin) {
      tmp.copy(pinWorld).project(camera);
      const x = (tmp.x * 0.5 + 0.5) * width;
      const y = (-tmp.y * 0.5 + 0.5) * height;
      pin.style.transform = `translate3d(${x - 5}px, ${y - 58}px, 0)`;
      pin.classList.toggle('is-visible', uniforms.uRise.value > 0.85 && tmp.z < 1 && scrollP < 0.6);
    }
  }

  const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
  io.observe(canvas);
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();
  window.addEventListener('pointermove', onPointer, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  start = performance.now();
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('scroll', onScroll);
    geo.dispose();
    material.dispose();
    renderer.dispose();
  };
}

/* ------------------------------------------------------------------ */
/* Topographic map, flat                                               */
/* ------------------------------------------------------------------ */

export function createContours(canvas, { seed = 1, density = 9, strength = 0.5, interactive = true } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'low-power' });
  renderer.setClearColor(0x000000, 0);
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = {
    uTime: { value: 0 },
    uRes: { value: new Vector2(1, 1) },
    uMouse: { value: new Vector2(-10, -10) },
    uMouseAmt: { value: 0 },
    uSeed: { value: seed },
    uDensity: { value: density },
    uStrength: { value: strength },
    uLine: { value: new Color('#a3a9b8') },
    uAccent: { value: new Color('#45b36a') },
  };
  const material = new ShaderMaterial({
    uniforms,
    transparent: true,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec2 uRes;
      uniform vec2 uMouse;
      uniform float uMouseAmt;
      uniform float uSeed;
      uniform float uDensity;
      uniform float uStrength;
      uniform vec3 uLine;
      uniform vec3 uAccent;
      varying vec2 vUv;
      ${NOISE}
      void main(){
        vec2 p = vUv * vec2(uRes.x / uRes.y, 1.0) * 2.2;
        vec2 q = p + vec2(uSeed * 7.13, uSeed * 3.71) + vec2(uTime * 0.012, uTime * 0.006);
        float h = fbm(q * 0.9) * 0.9 + ridged(q * 0.45) * 0.6;
        vec2 m = uMouse * vec2(uRes.x / uRes.y, 1.0) * 2.2;
        float d = length(p - m);
        float bump = exp(-d * d * 5.0) * 0.45 * uMouseAmt;
        h += bump;
        float s = h * uDensity;
        float w = fwidth(s);
        float line = 1.0 - smoothstep(0.0, w * 1.2, abs(fract(s - 0.5) - 0.5));
        float s5 = s / 5.0;
        float index = 1.0 - smoothstep(0.0, fwidth(s5) * 1.6, abs(fract(s5 - 0.5) - 0.5));
        float a = (line * 0.55 + index * 0.45) * uStrength;
        vec3 col = mix(uLine, uAccent, smoothstep(0.08, 0.3, bump));
        // Soft vignette so the map dissolves at the edges.
        vec2 c = vUv - 0.5;
        a *= smoothstep(0.75, 0.2, length(c * vec2(1.0, 1.3)));
        gl_FragColor = vec4(col, a);
      }
    `,
  });
  const mesh = new Mesh(new PlaneGeometry(2, 2), material);
  scene.add(mesh);

  let visible = true;
  let raf = 0;
  const target = new Vector2(-10, -10);
  let amt = 0;
  let amtTarget = 0;
  const start = performance.now();

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(w, h, false);
    uniforms.uRes.value.set(w, h);
  }
  function onPointer(e) {
    const r = canvas.getBoundingClientRect();
    target.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
    amtTarget = e.clientY > r.top && e.clientY < r.bottom ? 1 : 0;
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    uniforms.uTime.value = reduced ? 0 : (now - start) / 1000;
    uniforms.uMouse.value.lerp(target, 0.08);
    amt += (amtTarget - amt) * 0.05;
    uniforms.uMouseAmt.value = amt;
    renderer.render(scene, camera);
  }

  const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
  io.observe(canvas);
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();
  if (interactive && !coarse) window.addEventListener('pointermove', onPointer, { passive: true });
  if (reduced) {
    renderer.render(scene, camera);
  } else {
    raf = requestAnimationFrame(frame);
  }
  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    window.removeEventListener('pointermove', onPointer);
    renderer.dispose();
  };
}
