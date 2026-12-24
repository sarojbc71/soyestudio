import { defineMiddleware } from 'astro:middleware';
import { site } from './data/site';

// Every link to another website opens in a new tab, on every page, including links typed inside
// blog posts. It runs at build time, so it is part of the HTML and new content needs nothing extra.
const own = new URL(site.url).hostname.replace(/^www\./, '');

export const onRequest = defineMiddleware(async (_, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const html = (await response.text()).replace(/<a\s[^>]*>/g, (tag) => {
    const href = tag.match(/\shref="(https?:\/\/[^"]+)"/)?.[1];
    if (!href || new URL(href).hostname.replace(/^www\./, '') === own) return tag;
    const rel = new Set((tag.match(/\srel="([^"]*)"/)?.[1] ?? '').split(/\s+/).filter(Boolean)).add('noopener');
    return `${tag.replace(/\s(?:target|rel)="[^"]*"/g, '').slice(0, -1)} target="_blank" rel="${[...rel].join(' ')}">`;
  });
  return new Response(html, { status: response.status, headers: response.headers });
});
