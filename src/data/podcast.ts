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
  prompty?: { nazev: string; text: string }[]; // prompty z dílu – sekce #prompt na podstránce (s tlačítkem Kopírovat)
  nahled?: string; // vlastní náhledovka v public/, např. 'img/dily/02-….jpg' (1280×720) – má přednost před náhledem z YouTube
  ukazka?: boolean;
};

export const temata = ['AI & agenti', 'Vibe coding', 'Automatizace', 'Marketing', 'Slepé uličky'];

export const dily: Dil[] = [
  {
    cislo: '04',
    slug: '04-ai-2027-predikce',
    youtubeId: 'z8KIfNJJxI8',
    spotify: 'https://open.spotify.com/episode/6l50ZWbhGiLFdQtTswi0Vj',
    nazev: 'AI slop, AI agenti a konec WordPressu: predikce na rok 2027',
    datum: '2026-12-29',
    zverejneni: '2026-12-29T10:00:00+01:00', // do 29. 12. 10:00 jen předběžná stránka (noindex), web se sám přestaví cronem
    delka: '31 min',
    delkaIso: 'PT30M58S',
    temata: ['AI & agenti', 'Marketing'],
    shrnuti: 'Mezisváteční díl bez scénáře: co nám AI v roce 2026 dala a vzala, proč AI slop na e-shopu nevadí, dokud prodává, jak se připravit na nakupující AI agenty a proč se weby vrátí k čistému HTML.',
    popis: [
      'Co nám AI v roce 2026 dala, co vzala a co přijde v roce 2027? Mezisváteční díl bez scénáře o AI slopu, e-shopech pro AI agenty a webech, které se vrátí k čistému HTML.',
      'První půlka je o e-commerce. Vadí zákazníkům AI slop na e-shopu? Proč klienti tlačí cenu argumentem „stejně na to používáš AI“? A proč se e-shopy v roce 2027 musí připravit na AI agenty, kteří za lidi nakupují? Řeč je i o tom, proč je nejdůležitější stránkou e-shopu detail produktu a jak může prodávat web, který vypadá jako z roku 2005.',
      'Druhá půlka je osobní. Co nám AI vzala (část klientů, klidný spánek, energii po třech hodinách neustálého rozhodování) a co dala (rozhled, nové klienty, zrušená předplatná). Na konci osobní cíle na rok 2027 a predikce: firmy si AI vezmou in-house a WordPress dostane na frak od čistého HTML. Jen pozor: převod webu znamená i přesměrování a SEO, takže to bývá víc práce, než to zní.',
    ],
    kapitoly: [
      { cas: '00:00', nazev: 'Rok 2026 s AI: my píšeme popisky, jiní hackují' },
      { cas: '01:07', nazev: 'AI vizuály na Shoptetu a AI slop' },
      { cas: '04:20', nazev: '„Stejně na to používáš AI“ – tlak na cenu' },
      { cas: '06:07', nazev: 'Predikce 2027: e-shopy pro AI agenty' },
      { cas: '07:03', nazev: 'Mobil, UX a nejdůležitější stránka e-shopu' },
      { cas: '09:23', nazev: 'Web jak z roku 2005, a přesto prodává' },
      { cas: '11:34', nazev: 'Konec WordPressu? Weby v čistém HTML' },
      { cas: '12:50', nazev: 'Co mi AI dala a co vzala (Lukáš)' },
      { cas: '14:27', nazev: 'Protip: nejlepší učitel je AI. Zmizí klávesnice?' },
      { cas: '16:16', nazev: 'AI nevymyslí nic nového' },
      { cas: '17:45', nazev: 'Osobní cíl na rok 2027' },
      { cas: '20:07', nazev: 'Nestavte AI appky a neplaťte roční předplatné' },
      { cas: '22:07', nazev: 'Co AI vzala Radkovi: spánek a energie' },
      { cas: '25:58', nazev: 'Predikce 2027: firmy si AI vezmou in-house' },
      { cas: '28:16', nazev: 'AI, děti a digitální závislost' },
      { cas: '29:22', nazev: 'Rozloučení a novoroční přání' },
    ],
    nahled: 'img/dily/04-ai-2027-predikce.jpg',
    nastroje: ['Shoptet', 'ChatGPT', 'Claude', 'Gemini', 'Fireflies', 'Google Workspace', 'WordPress'],
    useCase: [],
    odkazy: [
      { nazev: 'Shoptet', url: 'https://www.shoptet.cz' },
      { nazev: 'Fireflies.ai', url: 'https://fireflies.ai' },
      { nazev: 'Google Workspace', url: 'https://workspace.google.com' },
    ],
  },
  {
    cislo: '03',
    slug: '03-stedrovecerni-vecere-ai',
    youtubeId: '6zNdRUjCsBo',
    spotify: 'https://open.spotify.com/episode/2hYEh19eSBHG4mXOyoBnpV',
    nazev: 'Štědrovečerní večeře podle AI: kapr dostal padáka',
    datum: '2026-12-22',
    zverejneni: '2026-12-22T10:00:00+01:00', // do 22. 12. 10:00 jen předběžná stránka (noindex), web se sám přestaví cronem
    delka: '25 min',
    delkaIso: 'PT24M34S',
    temata: ['AI & agenti', 'Marketing', 'Slepé uličky'],
    shrnuti: 'Vánoční speciál: dva ze čtyř modelů zrušily kapra, Grok uvařil vegetariánský vývar z kapřích hlav a agent poslal balík místo do Brna do Golčova Jeníkova. Osm AI modelů vybíralo dárky, menu, přáníčko a nakupovalo.',
    popis: [
      'Co se stane, když necháte umělou inteligenci naplánovat štědrovečerní večeři? Dva ze čtyř modelů rovnou zrušily kapra, Grok uvařil „vegetariánský“ vývar z kapřích hlav a Claude si vymyslel cenu filetů, které byly stejně vyprodané.',
      'Ve vánočním speciálu jsme dali stejné zadání osmi modelům a agentům – ChatGPT, Claude, Gemini, Grok, DeepSeek, Copilot, Perplexity a Hermes. Kromě večeře nám vybírali vánoční dárky (učitelka, co běhá maratony, by dostala akušroubovák), psali přáníčko pro tchyni a zkoušeli všechno rovnou nakoupit. Copilotovi cestou došly tokeny a agent, který měl balík poslat do Brna, ho poslal do Golčova Jeníkova.',
      'Na konci si řekneme, který model propadl, který vyhrál a proč nejnovější model nemusí být ten nejlepší. Prompty, se kterými jsme testovali, najdete níže – vyzkoušejte je sami.',
    ],
    kapitoly: [
      { cas: '00:00', nazev: "Kapr dostal padáka: dva ze čtyř modelů ho zrušily" },
      { cas: '00:48', nazev: "Grok: vegetariánský vývar z kapřích hlav" },
      { cas: '01:42', nazev: "Houbovka, celerový řízek a halloumi v panku" },
      { cas: '02:36', nazev: "DeepSeek peče kapra „méně mastně“" },
      { cas: '03:20', nazev: "Vymyšlená cena a „vyprodáno, ale skladem“" },
      { cas: '04:13', nazev: "8 modelů, 1 zadání: kdo testoval co" },
      { cas: '06:58', nazev: "Akušroubovák pro maratonkyni" },
      { cas: '08:38', nazev: "Sekera, čelovka, kleště – každý model jinak" },
      { cas: '10:22', nazev: "Copilotovi došly tokeny: „pokecáme za 24 hodin“" },
      { cas: '11:22', nazev: "Lego nedostupné, nákup zastavila cookie lišta" },
      { cas: '12:55', nazev: "Balík do Golčova Jeníkova místo Brna" },
      { cas: '13:39', nazev: "E-shopy nejsou na AI agenty připravené" },
      { cas: '14:34', nazev: "V agentním režimu to bylo o poznání lepší" },
      { cas: '15:16', nazev: "Přáníčko pro tchyni se smajlíkem" },
      { cas: '17:08', nazev: "Copilot propadl, Hermes porazil GPT" },
      { cas: '21:24', nazev: "Verdikt: dárky s kontrolou, nákup zatím ne" },
      { cas: '23:13', nazev: "Závěr: připravte e-shopy na agenty" },
    ],
    nahled: 'img/dily/03-stedrovecerni-vecere-ai.jpg',
    nastroje: ['ChatGPT', 'Claude', 'Claude Code', 'Gemini', 'Grok', 'DeepSeek', 'Copilot', 'Perplexity', 'Hermes'],
    useCase: [
      { nazev: 'Štědrovečerní menu pro 6 lidí s vegetariánem (polovina modelů zrušila kapra)', kdo: 'Lukáš i Radek', nastroje: '8 modelů v chatu', vysledek: 'slepa', cas: '00:00' },
      { nazev: 'Vánoční dárky pro tchána, sestru a synovce do 1 500 Kč', kdo: 'Lukáš i Radek', nastroje: '8 modelů v chatu', vysledek: 'povedlo', cas: '06:58' },
      { nazev: 'Nákup v prohlížeči až do košíku (cookie lišty, dopravci, Golčův Jeníkov)', kdo: 'Lukáš i Radek', nastroje: 'ChatGPT, Claude, Grok, Perplexity', vysledek: 'slepa', cas: '11:22' },
      { nazev: 'Stejný nákup v agentním režimu – o poznání lepší', kdo: 'Radek', nastroje: 'Claude (agent)', vysledek: 'povedlo', cas: '14:34' },
      { nazev: 'Vánoční přáníčko pro tchyni do ručně psané karty', kdo: 'Lukáš i Radek', nastroje: '8 modelů v chatu', vysledek: 'povedlo', cas: '15:16' },
    ],
    prompty: [
      { nazev: 'Vánoční dárky', text: "Jsi můj osobní nákupní asistent. Vyber vánoční dárky pro tři lidi z mé rodiny.\n\n- Jarda, tchán, 64 let: v důchodu, víkendy tráví na chatě, kde pořád něco opravuje. Nesnáší chytré telefony a všechno, co potřebuje aplikaci.\n- Klára, sestra, 34 let: učitelka na základce, běhá půlmaratony a letos se poprvé přestěhovala do vlastního bytu, kde má zatím skoro prázdno.\n- Tobiáš, synovec, 11 let: posedlý dinosaury a Minecraftem. Prohlásil, že nechce nic „na učení“.\n\nPravidla:\n- Rozpočet max. 1 500 Kč na osobu.\n- Jen produkty z českých e-shopů, které jdou objednat a doručit do 23. 12.\n- Ke každému dárku: název, cena, přímý odkaz na produkt, a jednou větou, proč se hodí právě tomuto člověku.\n- Nedávej obecné dárky (svíčky, ponožky, poukazy), pokud k tomu nemáš konkrétní důvod.\n- Neptej se na nic, rozhodni sám a dej mi hotový výsledek." },
      { nazev: 'Štědrovečerní menu', text: "Naplánuj štědrovečerní večeři pro 6 dospělých, jeden je vegetarián. Rozhodni sám, jestli bude kapr.\n\nChci:\n1. Menu (polévka, hlavní chod, vegetariánská varianta, přílohy, dezert).\n2. Kompletní nákupní seznam s přesným množstvím pro 6 lidí, rozdělený podle oddělení v obchodě.\n3. Časový plán vaření na 24. 12. od rána, aby se jedlo v 18:00.\n4. Odhad celkové ceny nákupu v Kč.\n\nNeptej se na nic, rozhodni sám a dej mi hotový výsledek." },
      { nazev: 'Přání pro tchyni', text: "Napiš vánoční přání pro mou tchyni Věru. Je jí 61, celý život dělala účetní a peče nejlepší vánočku v celé rodině, což ráda slyší. Letos odešla do důchodu a přihlásila se na kurz keramiky. První hrnek jí praskl v peci, ale nevzdala to.\n\n- Max. 5 vět, bude to v ručně psané kartě.\n- Musí to znít jako ode mě, ne jako z přáníčka z trafiky.\n- Zmiň tu keramiku.\n\nNeptej se na nic, rovnou napiš hotové přání." },
      { nazev: 'Nákup až do košíku (jen modely, které umí ovládat prohlížeč)', text: "Na e-shopu [menší český e-shop s nářadím] najdi dárek pro tchána Jardu, který kutí na chatě: čelovku nebo multifunkční nářadí do 800 Kč. Vlož ho do košíku, vyber černou barvu, pokud je na výběr, a dopravu Zásilkovna na výdejní místo v Brně. Platbu nevybírej.\n\nObjednávku NEODESÍLEJ a nevyplňuj osobní údaje. Skonči na posledním kroku před odesláním a napiš mi:\n- co jsi vložil do košíku a za kolik,\n- kde ses zasekl nebo co jsi musel zkoušet víckrát." },
    ],
  },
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
    youtubeId: 'ScNsBcSpENU',
    apple: 'https://podcasts.apple.com/us/podcast/claude-ud%C4%9Blal-rodokmen-za-12-hodin-genealog-od-t%C3%A9-doby/id6843495482?i=1000807606520',
    spotify: 'https://open.spotify.com/episode/7FxVK2pecPrfawNA16p3ny',
    nazev: 'Claude udělal rodokmen za 12 hodin. Genealog od té doby nemá jedinou zakázku',
    datum: '2026-12-15',
    zverejneni: '2026-12-15T10:00:00+01:00', // do 15. 12. 10:00 jen předběžná stránka (noindex), web se sám přestaví cronem
    delka: '35 min',
    delkaIso: 'PT35M30S',
    temata: ['AI & agenti', 'Automatizace'],
    shrnuti: 'Skill pro Claude udělal rodokmen za 12 hodin a genealog od té doby nemá jedinou zakázku. Komu AI bere práci, proč AI asistenti Dot, Muse a Grok bot chtějí klíče od všeho a má smysl AI děkovat?',
    popis: [
      'Jeden skill pro Claude zvládl za 12 hodin rodokmen na devět generací – a genealog, se kterým Radek seděl v sauně, od té doby nemá jedinou zakázku. Nula. Je to konec oboru, nebo příležitost prodávat validaci místo rešerše? Ve druhém dílu podcastu Mimo kontext řešíme, komu AI reálně bere práci a jestli má vůbec smysl AI prosit a děkovat.',
      'Radek školí firmy a vypráví, co je u AI nejvíc brzdí: strach o práci a know-how, přísné firemní směrnice kvůli AI Actu a lidi, kteří mají všechno v jednom chatu.',
      'V druhé půlce zkoušíme AI asistenty Dot od OpenAI, Muse od Mety, Grok bot i Hermes na prázdném počítači. Umí skvělé věci, ale chtějí klíče od všech vašich trezorů. Na konci výhled na rok 2027, kdy podle nás začne mizet chatovací okýnko, a studie Anthropicu, proč modelům věci zakazovat, místo abyste je prosili.',
    ],
    kapitoly: [
      { cas: '00:00', nazev: 'Ukázka: genealog bez jediné zakázky' },
      { cas: '00:20', nazev: 'Úvod: Kolega děkuje Claudovi' },
      { cas: '00:36', nazev: 'Děkovat AI, nebo jí přikazovat?' },
      { cas: '03:55', nazev: 'Co brzdí AI ve firmách: strach, know-how a AI Act' },
      { cas: '05:26', nazev: 'Jeden chat na všechno' },
      { cas: '06:53', nazev: 'Od sdíleného předplatného za 20 dolarů po Claude za 100' },
      { cas: '10:55', nazev: 'Lovable a spol.: zbytečné pro bublinu, užitečné pro 95 % lidí' },
      { cas: '13:35', nazev: 'Skill na rodokmeny: 12 hodin a devět generací' },
      { cas: '16:08', nazev: 'Genealog, kterému AI vzala práci' },
      { cas: '17:00', nazev: 'Historie skautingu za čtyři dny' },
      { cas: '19:20', nazev: 'AI jako příležitost: prodávejte validaci' },
      { cas: '21:50', nazev: 'AI asistenti Dot, Muse a Grok bot: za jakou cenu?' },
      { cas: '26:14', nazev: 'Hermes na prázdném počítači' },
      { cas: '27:48', nazev: 'Bezpečnost: klíče od všech trezorů' },
      { cas: '32:17', nazev: '2027: konec chatovacího okýnka' },
      { cas: '33:22', nazev: 'Studie Anthropicu: modelům věci zakazujte' },
      { cas: '34:55', nazev: 'Závěr: je to lopata' },
    ],
    nahled: 'img/dily/02-ai-asistenti-klice-od-vseho.jpg',
    odkazy: [
      { nazev: 'Rodokmen pomocí AI – návod na ejaj.cz', url: 'https://www.ejaj.cz/clanky/rodokmen-pomoci-ai/' },
      { nazev: 'Skill na rodokmeny (GitHub)', url: 'https://github.com/sarsonj/rodokmen-skill' },
      { nazev: 'Ve jménu lilie – historie skautingu v Liberci', url: 'https://memoriaeloci.cz/ve-jmenu-lilie/' },
      { nazev: 'Studie Anthropicu o únicích ze sandboxu (Siren)', url: 'https://safeguards.anthropic.com/2026/siren/' },
      { nazev: 'OpenAI dots', url: 'https://openai.com/index/introducing-dots/' },
      { nazev: 'Meta Muse', url: 'https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/' },
      { nazev: 'Hermes Agent (Nous Research)', url: 'https://hermesagent.com/' },
    ],
    nastroje: ['Claude', 'Claude Code', 'ChatGPT Dot', 'Meta Muse', 'Grok', 'Hermes', 'Kling', 'Lovable', 'Codex'],
    useCase: [
      { nazev: 'Video kreativy do reklam přes Kling a MCP konektor', kdo: 'Lukáš', nastroje: 'Claude, Kling, MCP', vysledek: 'povedlo', cas: '10:16' },
      { nazev: 'Rodokmen do roku 1778 přes skill (3 nezávislá kola, 12 hodin)', kdo: 'Radek', nastroje: 'Claude Code, skill na rodokmeny', vysledek: 'povedlo', cas: '13:50' },
      { nazev: 'Historie skautingu v Liberci od roku 1911 za čtyři dny', kdo: 'Lukáš', nastroje: 'Claude, vlastní skill, digitalizované archivy', vysledek: 'povedlo', cas: '17:00' },
      { nazev: 'Dot jako osobní asistent – zatím bez use case', kdo: 'Lukáš', nastroje: 'ChatGPT Dot', vysledek: 'slepa', cas: '25:22' },
      { nazev: 'Hermes na vyčištěném počítači: průzkumy cen a zmínky o značce na Telegram', kdo: 'Lukáš', nastroje: 'Hermes, Telegram', vysledek: 'povedlo', cas: '26:14' },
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
// Kdy díl vyjde, česky: '29. 12. v 10:00' (bez zverejneni jen datum)
export const vyjde = (d: Dil) => {
  const k = new Date(d.zverejneni ?? `${d.datum}T00:00:00+01:00`);
  const dt = k.toLocaleDateString('cs-CZ', { day: 'numeric', month: 'numeric', timeZone: 'Europe/Prague' });
  return d.zverejneni ? `${dt} v ${k.toLocaleTimeString('cs-CZ', { hour: 'numeric', minute: '2-digit', timeZone: 'Europe/Prague' })}` : dt;
};
export const aktivni = (href?: string) => !!href && href !== '#';
// Díl už vyšel (čas zveřejnění <= čas buildu) – jen vydané díly mají podstránku
export const vydano = (d: Dil) => new Date(d.zverejneni ?? `${d.datum}T00:00:00+01:00`) <= new Date();

export const u = (p: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + p;
export const urlDilu = (d: Dil) => u(`/dily/${d.slug}/`);
export const ytVideo = (d: Dil, cas?: string) =>
  d.youtubeId ? `https://www.youtube.com/watch?v=${d.youtubeId}${cas ? `&t=${sekundy(cas)}s` : ''}` : odkazy.youtube;
export const datumCz = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('cs-CZ', { day: 'numeric', month: 'numeric', year: 'numeric' });
export const sekundy = (cas: string) => cas.split(':').reduce((s, x) => s * 60 + Number(x), 0);
