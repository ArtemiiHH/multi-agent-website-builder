// Usage: node scripts/inline.mjs <in.html> <out.html>
// Makes a self-contained copy of a variant for Figma's html_to_figma import:
// local images (src="..." / srcset / CSS url(...)) become base64 data URIs.
// Remote URLs (http/https, e.g. Google Fonts) are left as they are.
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { dirname, resolve, extname } from 'path';

const [inp, out] = process.argv.slice(2);
if (!inp || !out) { console.error('usage: inline.mjs <in.html> <out.html>'); process.exit(1); }

const base = dirname(resolve(inp));
const MIME = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.avif': 'image/avif', '.ico': 'image/x-icon' };
const missing = new Set();

const toData = (ref) => {
  if (/^(data:|https?:|\/\/|#)/i.test(ref)) return ref;
  const p = resolve(base, decodeURI(ref.split(/[?#]/)[0]));
  const mime = MIME[extname(p).toLowerCase()];
  if (!mime || !existsSync(p)) { missing.add(ref); return ref; }
  return `data:${mime};base64,${readFileSync(p).toString('base64')}`;
};

// html_to_figma lays pages out at a 1280px viewport, so vw-based sizes (clamp(…, 6vw, …))
// come in ~11% too small. Resolve vw/vh against the 1440×900 design viewport, in CSS only.
// Runs before image inlining so base64 payloads are never touched.
const VW = 1440 / 100, VH = 900 / 100;
const fixUnits = css => css.replace(/(-?\d*\.?\d+)(vw|vh|svh|dvh|lvh)\b/g, (_, n, u) =>
  `${+(parseFloat(n) * (u === 'vw' ? VW : VH)).toFixed(2)}px`);

let html = readFileSync(inp, 'utf8')
  .replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, (_, a, css, b) => a + fixUnits(css) + b)
  .replace(/(\sstyle=)(["'])(.*?)\2/gi, (_, a, q, v) => `${a}${q}${fixUnits(v)}${q}`)
  .replace(/(\ssrc=)(["'])(.*?)\2/gi, (_, a, q, v) => `${a}${q}${toData(v)}${q}`)
  .replace(/(\ssrcset=)(["'])(.*?)\2/gi, (_, a, q, v) =>
    `${a}${q}${v.split(',').map(s => { const [u, ...d] = s.trim().split(/\s+/); return [toData(u), ...d].join(' '); }).join(', ')}${q}`)
  .replace(/url\(\s*(["']?)([^"')]+)\1\s*\)/gi, (_, q, v) => `url(${q}${toData(v)}${q})`);

// html_to_figma lays pages out at a 1280px viewport; pin the page to the 1440px design width.
const pin = '<style data-figma-pin>html,body{width:1440px;min-width:1440px;}</style>';
html = /<\/head>/i.test(html) ? html.replace(/<\/head>/i, `${pin}</head>`) : pin + html;

writeFileSync(out, html);
const mb = (Buffer.byteLength(html) / 1048576).toFixed(2);
console.log(`saved ${out} (${mb} MB)`);
if (missing.size) console.warn('not inlined (missing or unknown type):', [...missing].join(', '));
if (mb > 50) console.warn('WARNING: over the 50MB html_to_figma limit');
