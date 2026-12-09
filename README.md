# Soye Studio website

The redesign of [soyestudio.com](https://soyestudio.com), built with [Astro](https://astro.build), GSAP and Lenis from the home page design in Figma. Astro renders every page to static HTML with no JavaScript by default, so the site needs no server and runs free on Cloudflare Pages or GitHub Pages.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:4321. `npm run build` writes the finished site to `dist/`, `npm run preview` serves that build, and `npm run check` type-checks the project.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/data/site.ts` | All copy and facts: contact details, nav, case studies, services, projects, reasons, reviews. Edit text here, not in components. |
| `src/pages/index.astro` | The home page, assembled from sections. |
| `src/components/` | One file per section: `Header` (with the mobile menu), `Hero`, `Services` (with the logo marquee), `Featured`, `Why`, `Reviews`, `Cta`, `Footer`, plus `Loader` and `Icon`. |
| `src/layouts/Base.astro` | The page shell and SEO: title, description, canonical, Open Graph and Twitter tags, and JSON-LD structured data. |
| `src/styles/global.css` | Colour and type tokens from the Figma file, buttons, and reveal defaults. |
| `src/scripts/` | Motion. `main.ts` (loader, smooth scroll, reveals, pinned case studies, marquee, cursor), `menu.ts`, `reviews.ts`, `strings.ts`. |
| `src/assets/` | Project images and avatars. Astro converts them to AVIF and WebP at several widths. |
| `src/icons/` | SVG icons, inlined so they take `currentColor`. |
| `public/` | Files served as they are: client logos, favicon, share image, robots.txt, manifest. |

## Motion

- **Page loader.** A teal panel with the wordmark and a counter driven by real loading (fonts and the first hero image). It lifts away and the hero headline rises line by line. Repeat visits in the same session get a shorter version.
- **Smooth scroll.** Lenis, synced with GSAP ScrollTrigger. In-page links glide to their section.
- **Hero case studies.** On desktop the section pins and the cards move sideways as you scroll, with the images drifting inside their frames. On touch screens they swipe with scroll snap.
- **Reveals.** Headings rise line by line (GSAP SplitText), images open like a blind, rules draw across and the service icons draw their strokes.
- **Logo marquee.** Speeds up with scroll velocity, follows scroll direction and pauses on hover.
- **Review deck.** Arrows, dots, the keyboard or a drag throw the top card aside and the next one settles in.
- **CTA strings.** The flow lines from the design are simulated as guitar strings with a 1D wave equation. On desktop, moving the cursor across a string plucks it. On phones and tablets the strings strum one after another when the panel scrolls into view, and a swipe plucks them.
- **Small touches.** Magnetic buttons, a cursor that turns into “View” over linked projects, card tilt with a soft light, and a light sweep across the footer wordmark.

Everything respects `prefers-reduced-motion`: the loader is skipped, content shows at once, and the strings stay still.

## SEO

- One `h1`, sections labelled by their headings, and descriptive alt text on every image.
- Canonical URL, Open Graph and Twitter card with a 1200 × 630 share image (`public/og.jpg`).
- JSON-LD for the studio (`ProfessionalService`), the site, the page and the service catalogue.
- `sitemap-index.xml` generated on build, referenced from `robots.txt`.
- Responsive AVIF and WebP images with explicit sizes, the first hero image loaded with high priority and the rest lazy loaded, and the Onest font self-hosted and preloaded.

## Deploy

### Cloudflare Pages (recommended, free)

1. In Cloudflare, go to Workers and Pages, then Create, then Pages, and connect this repository.
2. Build command `npm run build`, output directory `dist`.
3. Add `soyestudio.com` under Custom domains.

### GitHub Pages (free)

`.github/workflows/deploy.yml` builds the site on every push to `main` and publishes it to the `gh-pages` branch. Until a custom domain is set, the site lives at `https://<user>.github.io/<repo>/`, which is why the workflow sets `BASE_PATH`. Remove that line once the domain points at GitHub Pages.

## Still to do

- About, Pricing, case study, Terms and Privacy pages. Until they exist, the nav and footer point to sections on the home page.
- A Dribbble link, if you want it in the footer and menu: add it to `socials` in `src/data/site.ts`.
- Live URLs for BABA SEO, BSY Law and Funkpiloten, so those project cards can link out like the others.
