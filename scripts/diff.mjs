// Usage: node scripts/diff.mjs <expected.png> <actual.png> [outDir] [--band=160] [--minor=0.03] [--major=0.2]
// Compares two full-page PNGs (e.g. renders/design.png vs a Figma screenshot) band by band
// and prints a text report. Minor regions (text rewraps, antialiasing: 3-12% of pixels) are
// listed as text only. Major regions (>20%: missing images, wrong crops, broken layout) are
// also written as half-scale side-by-side crops into outDir. Look only at those.
// Exit code 0 = nothing major, 2 = major differences found.
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'fs';

const args = process.argv.slice(2);
const opt = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')));
const [a, b, outDir] = args.filter(a => !a.startsWith('--'));
if (!a || !b) { console.error('usage: diff.mjs <expected.png> <actual.png> [outDir] [--band=160] [--minor=0.03] [--major=0.2]'); process.exit(1); }
const BAND = +(opt.band || 160), THR = +(opt.minor || 0.03), MAJOR = +(opt.major || 0.2);
const uri = p => 'data:image/png;base64,' + readFileSync(p).toString('base64');

const browser = await chromium.launch();
const page = await browser.newPage();
const res = await page.evaluate(async ({ A, B, BAND, THR }) => {
  const load = s => new Promise((ok, err) => { const i = new Image(); i.onload = () => ok(i); i.onerror = err; i.src = s; });
  const [ia, ib] = await Promise.all([load(A), load(B)]);
  // Compare at 1/8 scale (kills antialiasing noise) and let each band slide ±SHIFT px
  // vertically to absorb small layout drift between Chrome and Figma.
  const Q = 8, SHIFT = 48;
  const W = Math.floor(Math.min(ia.width, ib.width) / Q), H = Math.ceil(Math.max(ia.height, ib.height) / Q);
  const px = img => { const c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
    x.drawImage(img, 0, 0, img.width / Q, img.height / Q); return x.getImageData(0, 0, W, H).data; };
  const da = px(ia), db = px(ib), bands = [], bq = Math.round(BAND / Q), sq = SHIFT / Q;
  const score = (y0, y1, dy) => { let diff = 0, n = 0;
    for (let y = y0; y < y1; y++) { const yb = y + dy; if (yb < 0 || yb >= H) { n += W; diff += W; continue; }
      for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, j = (yb * W + x) * 4; n++;
        if (Math.abs(da[i] - db[j]) + Math.abs(da[i + 1] - db[j + 1]) + Math.abs(da[i + 2] - db[j + 2]) > 120) diff++; } }
    return diff / n; };
  let drift = 0;
  for (let y0 = 0; y0 < H; y0 += bq) {
    const y1 = Math.min(H, y0 + bq); let best = 1, bestDy = drift;
    for (let dy = drift - sq; dy <= drift + sq; dy++) { const r = score(y0, y1, dy); if (r < best) { best = r; bestDy = dy; } }
    drift = bestDy;
    bands.push({ y0: y0 * Q, y1: y1 * Q, r: best });
  }
  // merge adjacent flagged bands into regions
  const regions = [];
  for (const bd of bands) if (bd.r > THR) {
    const last = regions[regions.length - 1];
    if (last && last.y1 === bd.y0) { last.y1 = bd.y1; last.max = Math.max(last.max, bd.r); } else regions.push({ y0: bd.y0, y1: bd.y1, max: bd.r });
  }
  return { wa: ia.width, ha: ia.height, wb: ib.width, hb: ib.height, regions };
}, { A: uri(a), B: uri(b), BAND, THR });

console.log(`expected ${res.wa}x${res.ha} · actual ${res.wb}x${res.hb} · height delta ${res.hb - res.ha}px`);
if (!res.regions.length) console.log('no differing regions');
let majors = 0;
for (const [k, r] of res.regions.entries()) {
  const major = r.max > MAJOR; majors += major;
  console.log(`${major ? 'MAJOR' : 'minor'} region ${k}: y ${r.y0}-${r.y1} (${r.y1 - r.y0}px), ${(r.max * 100).toFixed(1)}% pixels differ`);
  if (!outDir || !major) continue;
  mkdirSync(outDir, { recursive: true });
  const h = Math.min(r.y1 - r.y0 + 80, 1400), top = Math.max(0, r.y0 - 40);
  const col = (s, l) => `<div style="width:720px;height:${h / 2 + 24}px;overflow:hidden;background:#fff"><div style="font:14px sans-serif;height:24px">${l}</div><img src="${uri(s)}" style="width:720px;display:block;margin-top:-${top / 2}px"></div>`;
  await page.setViewportSize({ width: 1480, height: Math.ceil(h / 2) + 24 });
  await page.setContent(`<body style="margin:0;display:flex;gap:40px;background:#999">${col(a, 'expected')}${col(b, 'actual')}</body>`);
  await page.waitForTimeout(100);
  const out = `${outDir}/region-${k}.png`;
  await page.screenshot({ path: out });
  console.log('  slice', out);
}
await browser.close();
if (majors) process.exit(2);
