# Soye Studio website

The redesign of [soyestudio.com](https://soyestudio.com): a static, multi page site built with Vite, GSAP and Three.js. It needs no CMS or server, so it runs free on Cloudflare Pages or GitHub Pages.

## Pages

For now the site is a single page: the home page hero, in `index.html`. The earlier About, Projects, case study, Pricing, Contact, legal and 404 pages are in the git history if you want them back.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:5173. `npm run build` writes the finished site to `dist/`, and `npm run preview` serves that build.

## How it is put together

- **Shared parts** live in `src/partials/`: the page head, header, icons and logo. A page pulls one in with `<!-- @include header -->`, and the small plugin in `vite.config.js` stitches them in at build time.
- **Styles** are in `src/styles/main.css`. Colours, type, radius and motion are CSS variables at the top.
- **Motion** is in `src/js/main.js`: the page curtain, the line by line headline reveal and the live Kathmandu clock.
- **3D** is in `src/js/terrain.js`: the Himalayan range in the hero, drawn as contour lines with Three.js shaders. The site still reads without WebGL.
- Everything respects `prefers-reduced-motion`.

## Design direction

- **Character:** warm, exact, a little playful
- **World:** the Himalaya at first light. The old line was “reach new heights”, so the hero is a range and Kathmandu is pinned in the valley
- **Accent:** the green from the bolt in the logo, used for the main button, focus and the one detail that matters
- **Signature:** altitude markers. The hero pins Kathmandu in the valley at 1,400 m
- **Type:** Instrument Serif for headlines, Geist for text, Geist Mono for figures and meta, all free on Google Fonts

The design rules follow [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), licensed CC BY 4.0.

## Deploy

### Cloudflare Pages (recommended, free)

1. Push this repository to GitHub.
2. In Cloudflare, go to Workers and Pages, then Create, then Pages, and connect the repository.
3. Build command `npm run build`, output directory `dist`.
4. Add `soyestudio.com` under Custom domains.

### GitHub Pages (free)

The workflow in `.github/workflows/deploy.yml` builds the site on every push to `main` and publishes it to the `gh-pages` branch, which GitHub Pages serves. Until a custom domain is set, the site lives at `https://<user>.github.io/<repo>/`, which is why the workflow sets `BASE_PATH`. Remove that line once the domain points at GitHub Pages.

## Still to do

- **Fonts.** They load from Google Fonts. For stricter GDPR compliance, download them and serve them from `public/fonts`.
