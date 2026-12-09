// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages without a custom domain serves the site from /<repo>/, so the
// deploy workflow passes BASE_PATH. With soyestudio.com pointed at the host, leave it unset.
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: 'https://soyestudio.com',
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  image: { responsiveStyles: true },
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
});
