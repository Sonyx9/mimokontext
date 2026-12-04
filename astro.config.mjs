import { defineConfig } from 'astro/config';

// ❓ Doménu zatím neznáme – až bude, doplnit `site: 'https://…'` (kvůli canonical a OG odkazům).
export default defineConfig({
  build: { format: 'directory' },
});
