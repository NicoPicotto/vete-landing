import type { APIRoute } from 'astro';

// Sitemap de una sola página. Si se agregan páginas, sumarlas acá.
const paginas = ['/', '/terminos', '/privacidad'];

export const GET: APIRoute = ({ site }) => {
  const urls = paginas
    .map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
