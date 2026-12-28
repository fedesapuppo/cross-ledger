// Full-page screenshots of the key pages. Start `npm run preview` first.
// Usage: OUT=/some/folder npm run shots
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const base = process.env.BASE ?? 'http://localhost:4321';
const out = process.env.OUT ?? 'test-results/screens';

const pages = {
  home: '/',
  'accounting-firms': '/accounting-firms/',
  vetting: '/vetting.html',
  about: '/about.html',
  careers: '/careers/',
  book: '/book/',
  faq: '/faq.html',
  terms: '/terms.html',
};
const sizes = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };

await mkdir(out, { recursive: true });
const browser = await chromium.launch();

await Promise.all(
  Object.entries(sizes).map(async ([size, viewport]) => {
    // Reduced motion shows every section without scrolling to it.
    const page = await browser.newPage({ viewport, reducedMotion: 'reduce' });
    for (const [name, path] of Object.entries(pages)) {
      await page.goto(base + path);
      await page.evaluate(async () => {
        for (const image of document.images) image.loading = 'eager';
        await Promise.all([...document.images].map((image) => image.decode()));
        await document.fonts.ready;
      });
      await page.screenshot({ path: `${out}/${name}-${size}.png`, fullPage: true });
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      console.log(`${name}-${size}.png ${height}px`);
    }
  }),
);

await browser.close();
