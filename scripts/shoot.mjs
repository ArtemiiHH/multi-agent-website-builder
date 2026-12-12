// Usage: node scripts/shoot.mjs <url> <out.png> [width=1440]
import { chromium } from 'playwright';
import { mkdirSync } from 'fs';
import { dirname } from 'path';

const [url, out, width = '1440'] = process.argv.slice(2);
if (!url || !out) { console.error('usage: shoot.mjs <url> <out.png> [width]'); process.exit(1); }
mkdirSync(dirname(out), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +width, height: 900 } });
await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
// scroll to trigger lazy-loaded content
await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 150)); }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(1000);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log('saved', out);
