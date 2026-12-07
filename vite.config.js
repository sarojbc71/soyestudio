import { defineConfig } from 'vite';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { resolve, join, relative } from 'node:path';
import { projects, filters } from './src/data/projects.js';

const root = process.cwd();
// Set BASE_PATH=/repo-name/ when the site is served from a sub folder (GitHub Pages without a custom domain).
const base = process.env.BASE_PATH || '/';

// Every .html file outside src, public, dist and node_modules is a page.
function findPages(dir, out = {}) {
  for (const name of readdirSync(dir)) {
    if (['node_modules', 'dist', 'public', 'src', '.git', '.github'].includes(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) findPages(full, out);
    else if (name.endsWith('.html')) out[relative(root, full).replace(/\.html$/, '').replace(/[\\/]/g, '_')] = full;
  }
  return out;
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function projectCard(p, i) {
  const href = p.caseStudy || p.url || null;
  const tag = href ? 'a' : 'article';
  const attrs = p.caseStudy
    ? ` href="${p.caseStudy}" data-cursor="Read case study"`
    : p.url
      ? ` href="${p.url}" target="_blank" rel="noopener" data-cursor="Visit site"`
      : '';
  const linkLabel = p.caseStudy ? 'Case study' : p.url ? 'Visit site' : '';
  return `
      <${tag} class="project-card" data-tags="${p.tags.join(' ')}"${attrs} data-reveal>
        <div class="project-card__media">
          <img src="/images/projects/${p.image}" alt="${esc(p.name)} website" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async" width="854" height="728">
        </div>
        <div class="project-card__body">
          <div class="project-card__head">
            <h3 class="project-card__name">${esc(p.name)}</h3>
            ${linkLabel ? `<span class="project-card__link">${linkLabel} <svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"/></svg></span>` : ''}
          </div>
          <p class="project-card__summary">${esc(p.summary)}</p>
          <ul class="project-card__tags">${p.labels.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
        </div>
      </${tag}>`;
}

function render(html, file) {
  let out = html;
  // Partials can include partials, so resolve a few levels deep.
  for (let depth = 0; depth < 4; depth++) {
    out = out.replace(/<!--\s*@include\s+([\w-]+)\s*-->/g, (_, name) => {
      const f = resolve(root, 'src/partials', name.endsWith('.svg') ? name : `${name}.html`);
      const svg = resolve(root, 'src/partials', `${name}.svg`);
      if (existsSync(f)) return readFileSync(f, 'utf8');
      if (existsSync(svg)) return readFileSync(svg, 'utf8');
      throw new Error(`Missing partial "${name}" in ${file}`);
    });
  }
  out = out.replace(/<!--\s*@projects\s+(featured|all)\s*-->/g, (_, which) => {
    const list = which === 'featured' ? projects.filter((p) => p.featured) : projects;
    return list.map(projectCard).join('');
  });
  out = out.replace(/<!--\s*@filters\s*-->/g, () =>
    filters
      .map((f, i) => {
        const count = f.id === 'all' ? projects.length : projects.filter((p) => p.tags.includes(f.id)).length;
        return `<button type="button" class="chip" data-filter="${f.id}" aria-pressed="${i === 0}">${f.label} <span class="chip__count">${String(count).padStart(2, '0')}</span></button>`;
      })
      .join('')
  );
  out = out.replace(/<!--\s*@count\s+projects\s*-->/g, String(projects.length));
  // Root relative links follow the base path.
  if (base !== '/') out = out.replace(/(href|src)="\/(?!\/|src\/)/g, `$1="${base}`);
  return out;
}

export default defineConfig({
  base,
  appType: 'mpa',
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 800,
    rollupOptions: { input: findPages(root) },
  },
  plugins: [
    {
      name: 'soye-html',
      transformIndexHtml: { order: 'pre', handler: (html, ctx) => render(html, ctx.filename) },
      // Clean URLs in dev, the same way Cloudflare Pages and GitHub Pages serve them.
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          const [path, q] = req.url.split('?');
          if (!path.includes('.') && path !== '/') {
            const clean = path.replace(/\/$/, '');
            if (existsSync(join(root, `${clean}.html`))) req.url = `${clean}.html${q ? `?${q}` : ''}`;
            else if (existsSync(join(root, clean, 'index.html'))) req.url = `${clean}/index.html`;
            else req.url = '/404.html';
          }
          next();
        });
      },
    },
  ],
});
