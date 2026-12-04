import { defineConfig } from 'astro/config';

// Web běží na GitHub Pages v podsložce: https://sonyx9.github.io/mimokontext/
// ❓ Až bude vlastní doména: site = 'https://domena.cz', base smazat (a přidat public/CNAME).
export default defineConfig({
  site: 'https://sonyx9.github.io',
  base: '/mimokontext',
  build: { format: 'directory' },
});
