// Usage: node scripts/render.mjs <file.html> <out.png> [width=1440]
import { chromium } from 'playwright';
import { mkdirSync } from 'fs';
import { dirname, resolve } from 'path';
import { pathToFileURL } from 'url';

const [file, out, width = '1440'] = process.argv.slice(2);
if (!file || !out) { console.error('usage: render.mjs <file.html> <out.png> [width]'); process.exit(1); }
mkdirSync(dirname(out), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +width, height: 900 } });
await page.goto(pathToFileURL(resolve(file)).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log('saved', out);
