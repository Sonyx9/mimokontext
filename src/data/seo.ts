// Strukturovaná data (JSON-LD) – jedna identita webu, seriálu a moderátorů napříč stránkami.
import { dily, hoste, odkazy, aktivni, vydano, type Dil } from './podcast';

export const SITE = 'https://mimokontext.cz';
export const abs = (p: string) => new URL(p, SITE).href;

export const ID = {
  web: `${SITE}/#website`,
  serial: `${SITE}/#podcast`,
  logo: `${SITE}/#logo`,
  osoba: (jmeno: string) => `${SITE}/#${jmeno.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, '-')}`,
};

export const ogObrazek = abs('/og.png');

const osoby = hoste.map((h) => ({
  '@type': 'Person',
  '@id': ID.osoba(h.jmeno),
  name: h.jmeno,
  description: h.popis,
  url: h.web,
  image: abs(`/${h.foto}`),
  sameAs: [h.web, h.linkedin].filter(aktivni),
}));

export const odkazOsob = hoste.map((h) => ({ '@id': ID.osoba(h.jmeno) }));

// Hlavní stránka: web, seriál, moderátoři
export const grafHlavni = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite', '@id': ID.web, url: `${SITE}/`, name: 'Mimo kontext', inLanguage: 'cs',
      publisher: { '@id': ID.serial },
    },
    {
      '@type': 'PodcastSeries', '@id': ID.serial, url: `${SITE}/`, name: 'Mimo kontext', inLanguage: 'cs',
      description: 'Podcast o AI v reálné práci. Jedno téma a pak to, co jsme s AI reálně postavili – i se slepými uličkami.',
      image: ogObrazek,
      author: odkazOsob,
      sameAs: [odkazy.youtube, odkazy.spotify, odkazy.apple].filter(aktivni),
      ...(dily.some(vydano) && {
        hasPart: dily.filter(vydano).map((d) => ({ '@id': `${abs(urlAbs(d))}#epizoda` })),
      }),
    },
    ...osoby,
  ],
});

export const urlAbs = (d: Dil) => abs(`/dily/${d.slug}/`);
export const obrazekDilu = (d: Dil) => d.nahled ? abs('/' + d.nahled) : d.youtubeId ? `https://i.ytimg.com/vi/${d.youtubeId}/maxresdefault.jpg` : ogObrazek;
