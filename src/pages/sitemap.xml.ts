// Sitemapa: jen stránky k indexaci – hlavní stránka a vydané díly (nevydané mají noindex, 404 tu není).
// Web se přestaví při každém pushi i v den vydání dílu (cron), takže nový díl se sem dostane sám.
import { dily, vydano } from '../data/podcast';
import { SITE, urlAbs } from '../data/seo';

export function GET() {
  const vydane = dily.filter(vydano);
  const posledni = vydane[0]?.datum;
  const urls = [
    { loc: `${SITE}/`, lastmod: posledni },
    ...vydane.map((d) => ({ loc: urlAbs(d), lastmod: d.datum })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((x) => `  <url><loc>${x.loc}</loc>${x.lastmod ? `<lastmod>${x.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
