import type { APIRoute } from 'astro';

// robots.txt: todo el sitio es público; apunta al sitemap con la dirección de `site` (astro.config.mjs)
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
