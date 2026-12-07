import { defineConfig } from 'vite';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { resolve, join, relative } from 'node:path';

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
          }
          next();
        });
      },
    },
  ],
});
