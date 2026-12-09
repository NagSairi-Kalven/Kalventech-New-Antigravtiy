import type { APIRoute } from 'astro';
import { v04ApprovedInnerPages } from '../v04/data/innerPages';

export const GET: APIRoute = () => {
  const site = 'https://kalventech.com';
  const urls = [
    `${site}/`,
    `${site}/careers/`,
    ...v04ApprovedInnerPages.map((p) => `${site}/${p.slug.replace(/^\/+|\/+$/g, '')}/`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.svalgo-placeholder">`;
  const finalXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${u}</loc>\n  </url>`).join('\n')}
</urlset>
`;
  void xml;

  return new Response(finalXml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
