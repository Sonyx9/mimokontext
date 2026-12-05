// Veškerý obsah webu na jednom místě. Nový díl = nová položka na začátek pole `dily`.
// Položky s `ukazka: true` jsou jen vzorová data pro kontrolu vzhledu – před spuštěním smazat.

export const odkazy = {
  youtube: 'https://www.youtube.com/@mimo-kontext',
  youtubeVidea: 'https://www.youtube.com/@mimo-kontext/videos', // přehled všech dílů na kanálu
  spotify: 'https://open.spotify.com/show/5NKwsUkSaiZoWfsCTqbshg', // celý podcast na Spotify
  apple: '#', // ❓ URL podcastu na Apple Podcasts (podcasts.apple.com/…) – dokud chybí, tlačítko je neaktivní
  email: 'lukas.koula@gmail.com', // kontakt (Navrhni téma → mailto)
};

export const frekvence = 'každých 14 dní'; // ❓ 7 / 14 dní

export type Kapitola = { cas: string; nazev: string };
export type UseCase = { nazev: string; kdo: string; nastroje: string; vysledek: 'povedlo' | 'slepa'; cas?: string };
export type Dil = {
  cislo: string;
  slug: string; // adresa podstránky /dily/{slug}/ – přepis leží v src/content/prepisy/{slug}.md
  nazev: string;
  datum: string; // ISO, např. 2026-12-18
  zverejneni?: string; // kdy se objeví podstránka dílu, např. '2026-12-08T10:00:00+01:00' (bez toho datum v 00:00 českého času)
  delka: string; // např. "25 min"
  youtubeId?: string; // ID videa, např. dQw4w9WgXcQ
  spotify?: string;
  apple?: string; // odkaz na epizodu v Apple Podcasts
  temata: string[];
  shrnuti: string; // krátký perex (seznam dílů, meta description)
  popis?: string[]; // delší popis dílu na podstránce – odstavce
  kapitoly: Kapitola[];
  nastroje: string[];
  useCase: UseCase[];
  ukazka?: boolean;
};

export const temata = ['AI & agenti', 'Vibe coding', 'Automatizace', 'Marketing', 'Slepé uličky'];

export const dily: Dil[] = [
  {
    cislo: '01',
    slug: '01-vibe-coding-hrbitov',
    youtubeId: 'YRVvaLZGeJM',
    spotify: 'https://open.spotify.com/episode/1rZkJjMHLJoESiCtlvDM4h',
    nazev: 'Vibe coding hřbitov: AI appky, které nakonec udělal líp Claude',
    datum: '2026-12-08',
    zverejneni: '2026-12-08T10:00:00+01:00', // do 8. 12. 10:00 má díl jen předběžnou stránku „připravujeme“ (noindex) a z HP na ni nevede odkaz – web se v tu dobu sám přestaví (.github/workflows/deploy.yml, cron)
    delka: '43 min',
    temata: ['AI & agenti', 'Vibe coding', 'Slepé uličky'],
    shrnuti: 'Nahradí Tě AI? Co už dnes umělá inteligence dělá za nás, proč na konci musí zůstat člověk a jestli je e-mail v době AI agentů korporátní přežitek.',
    popis: [
      'Nahradí Tě AI? V prvním dílu podcastu Mimo kontext řešíme, co už dnes umělá inteligence dělá za nás, proč na konci každého řetězce musí zůstat člověk a jestli je e-mail v době AI agentů jen korporátní přežitek.',
      'V druhé půlce otevíráme hřbitov našich AI projektů: AI nákupní košík, který napoprvé objednal 14 kg brambor, vlastní aplikace, které nakonec udělá líp Claude, a hlavně otázka, kdy se vyplatí aplikaci si postavit a kdy prostě zaplatit předplatné.',
    ],
    kapitoly: [
      { cas: '00:00', nazev: 'Úvod: Nahradí Tě AI?' },
      { cas: '01:16', nazev: 'Co už AI nahrazuje a proč musí zůstat člověk v loopu' },
      { cas: '04:26', nazev: 'Odklikávání agentů a e-mail, který odešel manželce' },
      { cas: '07:15', nazev: 'Je e-mail korporátní přežitek?' },
      { cas: '09:09', nazev: 'Chaos v oknech a schvalování agentů' },
      { cas: '12:08', nazev: 'Jedno sdílené místo pravdy' },
      { cas: '13:04', nazev: 'AI je kladivo: očekávání a promptování' },
      { cas: '14:59', nazev: 'Diktování a voice mód v autě' },
      { cas: '19:44', nazev: 'Hřbitov projektů a AI dopamin' },
      { cas: '22:30', nazev: 'Use case: AI nákupní košík a 14 kg brambor' },
      { cas: '24:34', nazev: 'Moneydesk a Claude místo vlastních aplikací' },
      { cas: '27:26', nazev: 'Jak se dostat k prvnímu platícímu zákazníkovi' },
      { cas: '30:15', nazev: 'Platit za Fakturoid, nebo si to postavit?' },
      { cas: '32:11', nazev: 'Bezpečnost a vlastní e-shop vs. Shoptet' },
      { cas: '34:07', nazev: 'Hodinovka vs. předplatné' },
      { cas: '38:32', nazev: 'Spam nabídky AI služeb bez IČO' },
      { cas: '40:34', nazev: 'Co bude za rok a půl' },
      { cas: '41:32', nazev: 'Závěr' },
    ],
    nastroje: ['Claude', 'ChatGPT', 'Gemini', 'Codex', 'Plaud', 'Notion', 'Trello', 'Slack', 'Fakturoid', 'Ahrefs', 'Google Ads', 'Shoptet'],
    useCase: [
      { nazev: 'AI nákupní košík podle jídelníčku (MCP napojené na Košík)', kdo: 'Radek', nastroje: 'Claude, MCP, Košík', vysledek: 'povedlo', cas: '22:30' },
      { nazev: 'Moneydesk – vlastní aplikace na fakturaci', kdo: 'Lukáš', nastroje: 'vlastní aplikace → Claude (schedule)', vysledek: 'slepa', cas: '24:34' },
      { nazev: 'Návrhy optimalizace Google Ads přes API', kdo: 'Lukáš', nastroje: 'Claude Cowork, Google Ads API, Ahrefs', vysledek: 'povedlo', cas: '25:30' },
      { nazev: 'Účetnictví a faktury místo placené aplikace', kdo: 'Radek', nastroje: 'Claude, Fakturoid, MCP', vysledek: 'povedlo', cas: '30:15' },
      { nazev: 'Aplikace na rodinný rozpočet', kdo: 'Radek', nastroje: 'vlastní aplikace → Claude dashboard', vysledek: 'slepa', cas: '39:34' },
    ],
  },
];

export const hoste = [
  { jmeno: 'Lukáš Koula', popis: 'PPC, SEO, měření, weby a Shoptet – AI v praxi marketéra.', web: 'https://lukaskoula.com', webLabel: 'lukaskoula.com', linkedin: 'https://www.linkedin.com/in/lukaskoula/', foto: 'img/lukas-koula.webp' },
  { jmeno: 'Radek Moťka', popis: 'AI trenér a lektor – „Učím firmy a lidi myslet s AI, ne jak promptovat.“', web: 'https://radekmotka.cz', webLabel: 'radekmotka.cz', linkedin: 'https://www.linkedin.com/in/radekmotka/', foto: 'img/radek-motka.webp' },
];

// pomocné funkce
export const vsechnyUseCase = dily.flatMap((d) => d.useCase.map((u) => ({ ...u, dil: d.cislo, slug: d.slug })));
// Odkaz v rámci webu – počítá s případným `base` v astro.config.mjs
// Odkaz je vyplněný (ne „#“ ani prázdný) – jinak se zobrazí jako neaktivní
export const aktivni = (href?: string) => !!href && href !== '#';
// Díl už vyšel (čas zveřejnění <= čas buildu) – jen vydané díly mají podstránku
export const vydano = (d: Dil) => new Date(d.zverejneni ?? `${d.datum}T00:00:00+01:00`) <= new Date();

export const u = (p: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + p;
export const urlDilu = (d: Dil) => u(`/dily/${d.slug}/`);
export const ytVideo = (d: Dil, cas?: string) =>
  d.youtubeId ? `https://www.youtube.com/watch?v=${d.youtubeId}${cas ? `&t=${sekundy(cas)}s` : ''}` : odkazy.youtube;
export const datumCz = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('cs-CZ', { day: 'numeric', month: 'numeric', year: 'numeric' });
export const sekundy = (cas: string) => cas.split(':').reduce((s, x) => s * 60 + Number(x), 0);
