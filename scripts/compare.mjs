// Usage: node scripts/compare.mjs <before.png> <after.png> <out.png> [cropHeight=2400]
// Builds a side-by-side "Before / After" image for cold emails.
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'fs';
import { dirname } from 'path';

const [before, after, out, crop = '2400'] = process.argv.slice(2);
if (!before || !after || !out) { console.error('usage: compare.mjs <before> <after> <out> [cropHeight]'); process.exit(1); }
mkdirSync(dirname(out), { recursive: true });
const b64 = p => 'data:image/png;base64,' + readFileSync(p).toString('base64');

const html = `<html><body style="margin:0;background:#f4f4f5;font-family:Inter,system-ui,sans-serif">
<div style="display:flex;gap:48px;padding:64px">
 ${[['Before', before], ['After', after]].map(([label, src]) => `
 <div style="flex:1">
   <div style="font-size:28px;font-weight:600;margin-bottom:20px;color:#18181b">${label}</div>
   <div style="height:${crop}px;overflow:hidden;border-radius:16px;box-shadow:0 10px 40px rgba(0,0,0,.12);background:#fff">
     <img src="${b64(src)}" style="width:100%;display:block"/>
   </div>
 </div>`).join('')}
</div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 2400, height: 900 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log('saved', out);
