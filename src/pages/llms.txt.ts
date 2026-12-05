// llms.txt – dobrovolný rozcestník pro AI nástroje (není požadavek Google, nenahrazuje sitemapu).
import { dily, hoste, odkazy, vydano, aktivni } from '../data/podcast';
import { SITE, urlAbs } from '../data/seo';

export function GET() {
  const vydane = dily.filter(vydano);
  const txt = `# Mimo kontext

> Český podcast o AI v reálné práci. Lukáš Koula (marketing, weby a e-shopy) a Radek Moťka (AI trenér a lektor) probírají jedno téma a pak to, co s AI reálně postavili – včetně slepých uliček. Každý díl má na webu kapitoly a celý přepis.

## Díly
${vydane.map((d) => `- [${d.cislo}: ${d.nazev}](${urlAbs(d)}): ${d.shrnuti}`).join('\n') || '- Zatím nevyšel žádný díl.'}

## Kde poslouchat
${[['YouTube', odkazy.youtube], ['Spotify', odkazy.spotify], ['Apple Podcasts', odkazy.apple]].filter(([, h]) => aktivni(h)).map(([n, h]) => `- [${n}](${h})`).join('\n')}

## Moderátoři
${hoste.map((h) => `- [${h.jmeno}](${h.web}): ${h.popis}`).join('\n')}

## Kontakt
- Návrh tématu nebo účast v podcastu: ${odkazy.email}
- Web: ${SITE}/
`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
