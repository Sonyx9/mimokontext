// Veškerý obsah webu na jednom místě. Nový díl = nová položka na začátek pole `dily`.
// Položky s `ukazka: true` jsou jen vzorová data pro kontrolu vzhledu – před spuštěním smazat.

export const odkazy = {
  youtube: 'https://www.youtube.com/@mimo-kontext',
  youtubeVidea: 'https://www.youtube.com/@mimo-kontext/videos', // přehled všech dílů na kanálu
  spotify: 'https://open.spotify.com/show/5NKwsUkSaiZoWfsCTqbshg', // celý podcast na Spotify
  apple: 'https://podcasts.apple.com/us/podcast/mimo-kontext/id6843495482', // celý podcast na Apple Podcasts
  email: 'lukas.koula@gmail.com', // kontakt (Navrhni téma → mailto)
};

export const frekvence = 'každý týden';

export type Kapitola = { cas: string; nazev: string };
export type UseCase = { nazev: string; kdo: string; nastroje: string; vysledek: 'povedlo' | 'slepa'; cas?: string };
export type Dil = {
  cislo: string;
  slug: string; // adresa podstránky /dily/{slug}/ – přepis leží v src/content/prepisy/{slug}.md
  nazev: string;
  datum: string; // ISO, např. 2026-12-18
  zverejneni?: string; // kdy se objeví podstránka dílu, např. '2026-12-08T10:00:00+01:00' (bez toho datum v 00:00 českého času)
  delka: string; // např. "25 min"
  delkaIso?: string; // přesná délka videa pro JSON-LD, např. PT40M37S
  youtubeId?: string; // ID videa, např. dQw4w9WgXcQ
  spotify?: string;
  apple?: string; // odkaz na epizodu v Apple Podcasts
  temata: string[];
  shrnuti: string; // krátký perex (seznam dílů, meta description)
  popis?: string[]; // delší popis dílu na podstránce – odstavce
  kapitoly: Kapitola[];
  nastroje: string[];
  useCase: UseCase[];
  odkazy?: { nazev: string; url: string }[]; // „Zmíněno v dílu“
  nahled?: string; // vlastní náhledovka v public/, např. 'img/dily/02-….jpg' (1280×720) – má přednost před náhledem z YouTube
  ukazka?: boolean;
};

export const temata = ['AI & agenti', 'Vibe coding', 'Automatizace', 'Marketing', 'Slepé uličky'];

export const dily: Dil[] = [
  {
    cislo: '01',
    slug: '01-vibe-coding-hrbitov',
    youtubeId: 'YRVvaLZGeJM',
    spotify: 'https://open.spotify.com/episode/1rZkJjMHLJoESiCtlvDM4h',
    apple: 'https://podcasts.apple.com/us/podcast/ai-appky-kter%C3%A9-nakonec-nahradil-s%C3%A1m-claude-1/id6843495482?i=1000806348765',
    nazev: 'Vibe coding hřbitov: AI appky, které nakonec nahradil sám Claude',
    datum: '2026-12-08',
    zverejneni: '2026-12-08T10:00:00+01:00', // do 8. 12. 10:00 má díl jen předběžnou stránku „připravujeme“ (noindex) a z HP na ni nevede odkaz – web se v tu dobu sám přestaví (.github/workflows/deploy.yml, cron)
    delka: '41 min',
    delkaIso: 'PT40M37S',
    temata: ['AI & agenti', 'Vibe coding', 'Slepé uličky'],
    shrnuti: 'AI košík, který objednal 14 kg brambor, vlastní appky, které nakonec nahradil sám Claude, a kdy se vyplatí appku postavit a kdy zaplatit předplatné.',
    popis: [
      'Nahradí Tě AI? V prvním dílu podcastu Mimo kontext řešíme, co už dnes umělá inteligence dělá za nás, proč na konci každého řetězce musí zůstat člověk a jestli je e-mail v době AI agentů jen korporátní přežitek.',
      'V druhé půlce otevíráme hřbitov našich AI projektů: AI nákupní košík, který napoprvé objednal 14 kg brambor, vlastní aplikace, které nakonec nahradil sám Claude, a hlavně otázka, kdy se vyplatí aplikaci si postavit a kdy prostě zaplatit předplatné.',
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
      { cas: '38:32', nazev: 'Závěr' },
    ],
    nastroje: ['Claude', 'ChatGPT', 'Gemini', 'Codex', 'Plaud', 'Notion', 'Trello', 'Slack', 'Fakturoid', 'Ahrefs', 'Google Ads', 'Shoptet'],
    useCase: [
      { nazev: 'AI nákupní košík podle jídelníčku (MCP napojené na Košík)', kdo: 'Radek', nastroje: 'Claude, MCP, Košík', vysledek: 'povedlo', cas: '22:30' },
      { nazev: 'Moneydesk – vlastní aplikace na fakturaci', kdo: 'Lukáš', nastroje: 'vlastní aplikace → Claude (schedule)', vysledek: 'slepa', cas: '24:34' },
      { nazev: 'Návrhy optimalizace Google Ads přes API', kdo: 'Lukáš', nastroje: 'Claude Cowork, Google Ads API, Ahrefs', vysledek: 'povedlo', cas: '25:30' },
      { nazev: 'Účetnictví a faktury místo placené aplikace', kdo: 'Radek', nastroje: 'Claude, Fakturoid, MCP', vysledek: 'povedlo', cas: '30:15' },
    ],
  },
  {
    cislo: '02',
    slug: '02-ai-asistenti-klice-od-vseho',
    youtubeId: 'Rr6lYHoIxsA',
    spotify: 'https://open.spotify.com/episode/7FxVK2pecPrfawNA16p3ny',
    nazev: 'AI asistenti chtějí klíče od všeho. A proč AI neděkujeme',
    datum: '2026-12-15',
    zverejneni: '2026-12-15T10:00:00+01:00', // do 15. 12. 10:00 jen předběžná stránka (noindex), web se sám přestaví cronem
    delka: '35 min',
    delkaIso: 'PT35M9S',
    temata: ['AI & agenti', 'Automatizace'],
    shrnuti: 'Děkovat AI, nebo jí přikazovat? Skill na rodokmeny, který vzal práci genealogovi, AI asistenti Dot, Muse a Grok bot, kteří chtějí klíče od všeho, a proč modelům věci zakazovat.',
    popis: [
      'Děkujete ChatGPT? Ve druhém dílu podcastu Mimo kontext řešíme, jestli má smysl AI prosit a děkovat, nebo jí rovnou přikazovat. A co nejčastěji brzdí AI ve firmách: strach o práci, o know-how a přísné firemní směrnice kvůli AI Actu.',
      'Pak příběh, který nás oba zarazil: skill na rodokmeny zvládl za 12 hodin devět generací a genealog, se kterým Radek seděl v sauně, od té doby nemá jedinou zakázku. Je to konec oboru, nebo příležitost prodávat validaci místo rešerše?',
      'V druhé půlce zkoušíme AI asistenty Dot od OpenAI, Muse od Mety, Grok bot i Hermes na prázdném počítači. Umí skvělé věci, ale chtějí klíče od všech vašich trezorů. Na konci výhled na rok 2027, kdy podle nás začne mizet chatovací okýnko, a studie Anthropicu, proč modelům věci zakazovat, místo abyste je prosili.',
    ],
    kapitoly: [
      { cas: '00:00', nazev: 'Úvod: Kolega děkuje Claudovi' },
      { cas: '00:16', nazev: 'Děkovat AI, nebo jí přikazovat?' },
      { cas: '03:35', nazev: 'Co brzdí AI ve firmách: strach, know-how a AI Act' },
      { cas: '05:06', nazev: 'Jeden chat na všechno' },
      { cas: '06:33', nazev: 'Od sdíleného předplatného za 20 dolarů po Claude za 100' },
      { cas: '10:35', nazev: 'Lovable a spol.: zbytečné pro bublinu, užitečné pro 95 % lidí' },
      { cas: '13:15', nazev: 'Skill na rodokmeny: 12 hodin a devět generací' },
      { cas: '15:48', nazev: 'Genealog, kterému AI vzala práci' },
      { cas: '16:40', nazev: 'Historie skautingu za čtyři dny' },
      { cas: '19:00', nazev: 'AI jako příležitost: prodávejte validaci' },
      { cas: '21:30', nazev: 'AI asistenti Dot, Muse a Grok bot: za jakou cenu?' },
      { cas: '25:54', nazev: 'Hermes na prázdném počítači' },
      { cas: '27:28', nazev: 'Bezpečnost: klíče od všech trezorů' },
      { cas: '31:57', nazev: '2027: konec chatovacího okýnka' },
      { cas: '33:02', nazev: 'Studie Anthropicu: modelům věci zakazujte' },
      { cas: '34:35', nazev: 'Závěr: je to lopata' },
    ],
    nahled: 'img/dily/02-ai-asistenti-klice-od-vseho.jpg',
    odkazy: [
      { nazev: 'Rodokmen pomocí AI – návod na ejaj.cz', url: 'https://www.ejaj.cz/clanky/rodokmen-pomoci-ai/' },
      { nazev: 'Skill na rodokmeny (GitHub)', url: 'https://github.com/sarsonj/rodokmen-skill' },
      { nazev: 'Ve jménu lilie – historie skautingu v Liberci', url: 'https://memoriaeloci.cz/ve-jmenu-lilie/' },
      { nazev: 'Studie Anthropicu o únicích ze sandboxu (Siren)', url: 'https://safeguards.anthropic.com/2026/siren/' },
      { nazev: 'OpenAI dots', url: 'https://openai.com/index/introducing-dots/' },
      { nazev: 'Meta Muse', url: 'https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/' },
      { nazev: 'Hermes Agent (Nous Research)', url: 'https://hermes-agent.nousresearch.com/' },
    ],
    nastroje: ['Claude', 'Claude Code', 'ChatGPT Dot', 'Meta Muse', 'Grok', 'Hermes', 'Kling', 'Lovable', 'Codex'],
    useCase: [
      { nazev: 'Video kreativy do reklam přes Kling a MCP konektor', kdo: 'Lukáš', nastroje: 'Claude, Kling, MCP', vysledek: 'povedlo', cas: '09:56' },
      { nazev: 'Rodokmen do roku 1778 přes skill (3 nezávislá kola, 12 hodin)', kdo: 'Radek', nastroje: 'Claude Code, skill na rodokmeny', vysledek: 'povedlo', cas: '13:30' },
      { nazev: 'Historie skautingu v Liberci od roku 1911 za čtyři dny', kdo: 'Lukáš', nastroje: 'Claude, vlastní skill, digitalizované archivy', vysledek: 'povedlo', cas: '16:40' },
      { nazev: 'Dot jako osobní asistent – zatím bez use case', kdo: 'Lukáš', nastroje: 'ChatGPT Dot', vysledek: 'slepa', cas: '25:02' },
      { nazev: 'Hermes na vyčištěném počítači: průzkumy cen a zmínky o značce na Telegram', kdo: 'Lukáš', nastroje: 'Hermes, Telegram', vysledek: 'povedlo', cas: '25:54' },
    ],
  },
];

// Vždy od nejnovějšího (HP, předchozí/další díl na podstránce) – nezáleží na pořadí zápisu výše
dily.sort((a, b) => b.datum.localeCompare(a.datum));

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
