// Extract one selected page per invocation. Keep raw research off the model's transcript.
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const [raw, folder] = process.argv.slice(2);
const url = new URL(raw);
if (!folder || !['https:', 'http:'].includes(url.protocol)) throw Error('Usage: extract.mjs URL OUTPUT_DIRECTORY');
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const response = await page.goto(url.href, { waitUntil: 'domcontentloaded', timeout: 60000 });
  if (!response?.ok()) throw Error('Page returned ' + response?.status());
  await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
  const data = await page.evaluate(() => ({
    url: location.href, title: document.title, text: document.body.innerText,
    headings: [...document.querySelectorAll('h1,h2,h3')].map(e => e.innerText.trim()).filter(Boolean),
    links: [...new Set([...document.links].map(a => a.href).filter(h => /^https?:/.test(h)))],
    images: [...document.images].map(i => ({ src: i.currentSrc || i.src, alt: i.alt })).filter(i => /^https?:/.test(i.src))
  }));
  if (url.pathname === '/') {
    const sitemap = new URL('/sitemap.xml', data.url);
    const res = await page.request.get(sitemap.href, { timeout: 8000 }).catch(() => null);
    data.sitemapRoutes = res?.ok() ? await page.evaluate(xml =>
      [...new DOMParser().parseFromString(xml, 'application/xml').querySelectorAll('loc')].map(e => e.textContent.trim()), await res.text()) : [];
  }
  const key = createHash('sha256').update(url.href).digest('hex').slice(0, 12);
  await mkdir(folder, { recursive: true });
  const path = join(folder, key + '.json');
  await writeFile(path, JSON.stringify(data, null, 2));
  console.log(path, JSON.stringify({ title: data.title, headings: data.headings.slice(0, 6), links: data.links.length, images: data.images.length, sitemapRoutes: data.sitemapRoutes?.length }));
} finally { await browser.close(); }
