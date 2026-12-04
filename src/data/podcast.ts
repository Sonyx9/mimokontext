// Veškerý obsah webu na jednom místě. Nový díl = nová položka na začátek pole `dily`.
// Položky s `ukazka: true` jsou jen vzorová data pro kontrolu vzhledu – před spuštěním smazat.

export const odkazy = {
  youtube: 'https://www.youtube.com/@mimo-kontext',
  spotify: '#', // ❓ URL podcastu na Spotify
  apple: '#', // ❓ URL podcastu na Apple Podcasts
  email: '', // ❓ kontaktní e-mail
};

export const frekvence = 'každých 14 dní'; // ❓ 7 / 14 dní

export type Kapitola = { cas: string; nazev: string };
export type UseCase = { nazev: string; kdo: string; nastroje: string; vysledek: 'povedlo' | 'slepa'; cas?: string };
export type Dil = {
  cislo: string;
  slug: string; // adresa podstránky /dily/{slug}/ – přepis leží v src/content/prepisy/{slug}.md
  nazev: string;
  datum: string; // ISO, např. 2026-12-18
  delka: string; // např. "25 min"
  youtubeId?: string; // ID videa, např. dQw4w9WgXcQ
  spotify?: string;
  apple?: string;
  temata: string[];
  shrnuti: string;
  kapitoly: Kapitola[];
  nastroje: string[];
  useCase: UseCase[];
  ukazka?: boolean;
};

export const temata = ['AI & agenti', 'Vibe coding', 'Automatizace', 'Marketing', 'Slepé uličky'];

export const dily: Dil[] = [
  {
    cislo: '01',
    slug: '01-rok-2026-v-ai',
    nazev: 'Rok 2026 v AI a co čekat v roce 2027',
    datum: '2026-12-18', // ❓ datum vydání zatím odhad
    delka: '25 min',
    temata: ['AI & agenti'],
    shrnuti: 'Ohlédnutí za rokem 2026 v umělé inteligenci a výhled na rok 2027 – co se z předpovědí splnilo a co přijde dál.',
    kapitoly: [
      { cas: '00:00', nazev: 'Úvod' },
      { cas: '00:40', nazev: 'Téma: rok 2026 v AI' },
      { cas: '12:30', nazev: 'Co jsme postavili' },
    ],
    nastroje: [],
    useCase: [],
  },
  {
    cislo: '00',
    slug: '00-ukazka-vibe-coding',
    nazev: '[Ukázka] Vibe coding: kde to přestává fungovat',
    datum: '2026-12-04',
    delka: '25 min',
    temata: ['Vibe coding', 'Slepé uličky'],
    shrnuti: 'Ukázkový díl pro kontrolu rozbalení, kapitol a tabulky use case.',
    kapitoly: [
      { cas: '00:00', nazev: 'Úvod' },
      { cas: '00:45', nazev: 'Téma: vibe coding v praxi' },
      { cas: '12:30', nazev: 'Co jsme postavili: web v Astru za odpoledne' },
      { cas: '23:40', nazev: 'Tip na konec' },
    ],
    nastroje: ['Astro', 'Claude Code'],
    useCase: [
      { nazev: 'Web v Astru za jedno odpoledne', kdo: 'Lukáš', nastroje: 'Astro, Claude Code', vysledek: 'povedlo', cas: '12:30' },
      { nazev: 'Vlastní AI appka místo hotových konektorů', kdo: 'Lukáš', nastroje: '[nástroje]', vysledek: 'slepa', cas: '18:10' },
    ],
    ukazka: true,
  },
];

export const hoste = [
  { jmeno: 'Lukáš Koula', popis: 'PPC, SEO, měření, weby a Shoptet – AI v praxi marketéra.', web: 'https://lukaskoula.com', webLabel: 'lukaskoula.com', linkedin: '#', foto: '' },
  { jmeno: 'Radek Moťka', popis: 'AI trenér a lektor – „Učím firmy a lidi myslet s AI, ne jak promptovat.“', web: 'https://radekmotka.cz', webLabel: 'radekmotka.cz', linkedin: '#', foto: '' },
];

// pomocné funkce
export const vsechnyUseCase = dily.flatMap((d) => d.useCase.map((u) => ({ ...u, dil: d.cislo, slug: d.slug })));
// Odkaz v rámci webu – počítá s podsložkou na GitHub Pages (base v astro.config.mjs)
export const u = (p: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + p;
export const urlDilu = (d: Dil) => u(`/dily/${d.slug}/`);
export const ytVideo = (d: Dil, cas?: string) =>
  d.youtubeId ? `https://www.youtube.com/watch?v=${d.youtubeId}${cas ? `&t=${sekundy(cas)}s` : ''}` : odkazy.youtube;
export const datumCz = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('cs-CZ', { day: 'numeric', month: 'numeric', year: 'numeric' });
export const sekundy = (cas: string) => cas.split(':').reduce((s, x) => s * 60 + Number(x), 0);
