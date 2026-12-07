# Soye Studio website

The redesign of [soyestudio.com](https://soyestudio.com): a static, multi page site built with Vite, GSAP and Three.js. It needs no CMS or server, so it runs free on Cloudflare Pages or GitHub Pages.

## Pages

| Page | File | URL |
| --- | --- | --- |
| Home | `index.html` | `/` |
| About | `about.html` | `/about` |
| Projects | `projects.html` | `/projects` |
| Case study | `projects/the-logan-school.html` | `/projects/the-logan-school` |
| Pricing | `pricing.html` | `/pricing` |
| Contact | `contact.html` | `/contact` |
| Privacy policy | `legal/privacy.html` | `/legal/privacy` |
| Terms and conditions | `legal/terms.html` | `/legal/terms` |
| Not found | `404.html` | any missing page |

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:5173. `npm run build` writes the finished site to `dist/`, and `npm run preview` serves that build.

## How it is put together

- **Shared parts** live in `src/partials/`: header, footer, icons, FAQ, reviews and the call to action. A page pulls one in with `<!-- @include footer -->`. The small plugin in `vite.config.js` stitches them in at build time, so every page ships as plain HTML that search engines can read.
- **Projects** come from one list, `src/data/projects.js`. Add an object there and an image in `public/images/projects/`, and the card shows up on `/projects` with the right filter counts. `featured: true` is for the home page set.
- **Styles** are in `src/styles/main.css`. Colours, type, radius and motion are CSS variables at the top.
- **Motion** is in `src/js/main.js`: Lenis smooth scrolling, page transitions, line by line heading reveals, the sideways project scroll, stacked service panels, the altitude counter on the About page, the project filter (GSAP Flip) and the before and after slider.
- **3D** is in `src/js/terrain.js`: the Himalayan range in the hero, drawn as contour lines with Three.js shaders, and the flat topographic map behind page headers that bends around the cursor. It only loads on pages that use it, and the site works without WebGL.
- Everything respects `prefers-reduced-motion`.

## Design direction

- **Character:** warm, exact, a little playful
- **World:** the Himalaya at first light. The old line was “reach new heights”, so the hero is a range and Kathmandu is pinned in the valley
- **Accent:** the green from the bolt in the logo, used for the main button, focus and the one detail that matters
- **Signature:** altitude markers. The process climbs from Kathmandu at 1,400 m to the summit at 8,849 m, and the 404 page is “lost at 404 m”
- **Type:** Instrument Serif for headlines, Geist for text, Geist Mono for figures and meta, all free on Google Fonts

The design rules follow [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), licensed CC BY 4.0.

## Deploy

### Cloudflare Pages (recommended, free)

1. Push this repository to GitHub.
2. In Cloudflare, go to Workers and Pages, then Create, then Pages, and connect the repository.
3. Build command `npm run build`, output directory `dist`.
4. Add `soyestudio.com` under Custom domains.

Cloudflare serves `/about` from `about.html` and uses `404.html` for missing pages on its own.

### GitHub Pages (free)

The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`. Turn it on under Settings, then Pages, then Source: GitHub Actions. Until a custom domain is set, the site lives at `https://<user>.github.io/<repo>/`, which is why the workflow sets `BASE_PATH`. Remove that line once the domain points at GitHub Pages.

## Still to wire up

- **Contact form.** Without a service it opens the visitor’s mail app with the message filled in. Add `data-endpoint="…"` on the form in `contact.html` with a Formspree, Web3Forms or Cloudflare Worker URL to send it directly.
- **Legal pages.** The privacy policy and terms are a starting template. Have them reviewed before launch.
- **Fonts.** They load from Google Fonts. For stricter GDPR compliance, download them and serve them from `public/fonts`.
- **Team photos.** Jenisha and Aunupama show initials until their portraits are added in `public/images/people/`.
- **More case studies.** Copy `projects/the-logan-school.html`, then set `caseStudy` on the project in `src/data/projects.js`.
