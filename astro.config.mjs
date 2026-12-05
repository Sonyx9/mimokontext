import { defineConfig } from 'astro/config';

// Web běží na GitHub Pages na vlastní doméně (public/CNAME).
export default defineConfig({
  site: 'https://mimokontext.cz',
  build: { format: 'directory' },
});
