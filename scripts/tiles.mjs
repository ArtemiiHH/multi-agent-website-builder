// Usage: node scripts/tiles.mjs <page.png> <outDir> [--scale=0.5] [--tile=1800] [--from=0] [--to=end]
// Cuts a full-page render into half-scale tiles for review, so a designer reads
// one ~900px-tall image per screenful instead of the whole page at full size.
// Use --from/--to (page px) to re-check only the sections you changed.
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'fs';

const args = process.argv.slice(2);
const opt = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')));
const [src, outDir] = args.filter(a => !a.startsWith('--'));
if (!src || !outDir) { console.error('usage: tiles.mjs <page.png> <outDir> [--scale=0.5] [--tile=1800] [--from=0] [--to=end]'); process.exit(1); }
const S = +(opt.scale || 0.5), T = +(opt.tile || 1800);
mkdirSync(outDir, { recursive: true });
const data = 'data:image/png;base64,' + readFileSync(src).toString('base64');

const browser = await chromium.launch();
const page = await browser.newPage();
const { w, h } = await page.evaluate(s => new Promise(ok => { const i = new Image(); i.onload = () => ok({ w: i.width, h: i.height }); i.src = s; }), data);
const from = +(opt.from || 0), to = Math.min(h, +(opt.to || h));
let k = 0;
for (let y = from; y < to; y += T, k++) {
  const th = Math.min(T, to - y);
  await page.setViewportSize({ width: Math.round(w * S), height: Math.round(th * S) });
  await page.setContent(`<body style="margin:0;overflow:hidden"><img src="${data}" style="width:${w * S}px;display:block;margin-top:-${y * S}px"></body>`);
  await page.waitForTimeout(50);
  const out = `${outDir}/tile-${String(k).padStart(2, '0')}-y${y}.png`;
  await page.screenshot({ path: out });
  console.log(out);
}
await browser.close();
