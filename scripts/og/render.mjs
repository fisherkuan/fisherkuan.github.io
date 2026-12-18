// Renders the social preview cards to og-image.png and assets/splitje/og-image.png.
// Run from the repo root: node scripts/og/render.mjs   (needs `playwright` or `@playwright/test` installed)
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const require = createRequire(path.join(process.cwd(), 'package.json'));
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('@playwright/test')); }

const cards = [
  { src: 'scripts/og/home.html', out: 'og-image.png', height: 630 },
  { src: 'scripts/og/splitje.html', out: 'assets/splitje/og-image.png', height: 627 },
];
const browser = await chromium.launch();
for (const c of cards) {
  const page = await browser.newPage({ viewport: { width: 1200, height: c.height } });
  await page.goto(pathToFileURL(path.join(root, c.src)).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, c.out) });
  console.log('wrote', c.out);
  await page.close();
}
await browser.close();
