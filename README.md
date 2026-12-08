# Mimo kontext – web podcastu

Statický web v Astru (podle wireframu v Claude Design „Mimo kontext – wireframe webu“): hlavní stránka + podstránka každého dílu s přepisem (`/dily/{slug}/`).

## Spuštění

```bash
npm install      # jen poprvé
npm run dev      # náhled na http://localhost:4321
npm run build    # hotový web ve složce dist/ → nahrát na hosting
```

## Kde co upravit

- **Zveřejnění dílu:** pole `zverejneni` – do té doby je na adrese dílu jen předběžná stránka „připravujeme“ (noindex, bez obsahu) a z webu na ni nevede odkaz. Web se musí po tom čase přestavět: přidat `cron` do `.github/workflows/deploy.yml` (nebo ručně Actions → Run workflow).
- **Obsah (díly, kapitoly, use case, hosté, odkazy na platformy):** `src/data/podcast.ts`
  - nový díl = nová položka na začátek pole `dily`; `youtubeId` = ID videa z YouTube
  - položky s `ukazka: true` jsou jen vzor pro kontrolu vzhledu – před spuštěním smazat
  - `slug` = adresa podstránky dílu, např. `01-vibe-coding-hrbitov` → `/dily/01-vibe-coding-hrbitov/`
- **Přepis dílu:** `src/content/prepisy/{slug}.md` – vzor je v `01-vibe-coding-hrbitov.md`
  - každá replika = odstavec `**[12:30] Lukáš:** text`
  - mezinadpisy `### Název kapitoly` (H3 – pod sekcí „přepis dílu“) rozdělí přepis podle kapitol
  - když soubor chybí, na stránce je „Přepis doplníme po vydání dílu.“
- **Texty sekcí:** `src/pages/index.astro`
- **Barvy a písmo:** `src/styles/global.css` (limetka `#C8F23A`, černá `#111`)
- **Ikona lomítek (12B):** `src/components/Lomitka.astro`, favicon `public/favicon.svg`

## Před spuštěním (❓ otevřené)

- [x] noindex vypnutý (5. 12. 2026)
- [x] Doména mimokontext.cz → `site` v `astro.config.mjs` + `public/CNAME`
- [x] Apple Podcasts – odkaz na pořad (`odkazy.apple`) · [ ] odkazy na epizody (`apple` u dílu)
- [x] Spotify pořad, kontaktní e-mail lukas.koula@gmail.com (`odkazy` v `src/data/podcast.ts`)
- [ ] Fotky hostitelů (pole `foto`, WebP, stejné pozadí a světlo) a odkazy na LinkedIn
- [ ] Napojit formuláře (newsletter, návrh tématu) – teď jen ukážou hlášku „zatím není napojený“
- [ ] Odkaz na zásady ochrany osobních údajů k newsletteru
- [ ] Frekvence dílů (`frekvence`)

## Technické poznámky

- Video se načítá až po kliknutí (náhled + červené Play, pak přehrávač z youtube-nocookie.com) – stránka je rychlá.
- Kapitoly nejnovějšího dílu přetočí video na daný čas; u ostatních dílů vedou na YouTube s časem.
- Odkaz `#ep-01` na hlavní stránce rozbalí konkrétní díl.
- Podstránka dílu má JSON-LD `PodcastEpisode` (s přepisem), `VideoObject` s kapitolami (až bude `youtubeId`) a drobečkovou navigaci.
- Sitemapu doplníme při spuštění (s noindexem nemá smysl).
- Písma Inter a JetBrains Mono jsou přibalená (@fontsource), nic se nenačítá z Google Fonts.
