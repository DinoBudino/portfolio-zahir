import type { APIRoute } from 'astro';

// Sitemap de las dos versiones del sitio (español en / e inglés en /en/), con hreflang entre ellas.
// Las direcciones salen de `site` (astro.config.mjs), así que cambian solas si cambia el dominio.
export const GET: APIRoute = ({ site }) => {
  const es = new URL('/', site).href;
  const en = new URL('/en/', site).href;
  const alt = `    <xhtml:link rel="alternate" hreflang="es" href="${es}" />
    <xhtml:link rel="alternate" hreflang="en" href="${en}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${es}" />`;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${es}</loc>
${alt}
  </url>
  <url>
    <loc>${en}</loc>
${alt}
  </url>
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
