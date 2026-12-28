// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://crossledger.net',
  output: 'static',
  // Keeps the published URLs: about.astro -> /about.html, book/index.astro -> /book/
  build: { format: 'preserve' },
  // The default JSX rules drop the space between a line break and a link.
  compressHTML: true,
  vite: { plugins: [tailwindcss()] },
});
