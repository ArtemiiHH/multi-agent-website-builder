// Figma finish pass for one imported design. Paste into use_figma as-is after
// replacing the three constants below. Follows the figma-use rules (one page
// switch, fonts loaded before edits, returns all mutated ids).
// It: positions the frame 200px right of "Before: …", sets hug height, names
// Page / Nav / Hero — … / Section — … / Final CTA / Footer from heading text,
// maps weights above 700 to Bold (designs only use ≤700), moves arrow glyphs
// to Inter when the brand font lacks them, and reports fonts + zero-gap grids.
const PAGE_ID = '__PAGE__';      // company page id, e.g. '1:3'
const TOP_ID = '__TOP__';        // id returned by the import, e.g. '12:2'
const COMPANY = '__COMPANY__';   // e.g. 'Hundred Systems'

const page = await figma.getNodeByIdAsync(PAGE_ID);
if (!page || page.type !== 'PAGE') return { error: 'page not found ' + PAGE_ID };
await figma.setCurrentPageAsync(page);
const top = await figma.getNodeByIdAsync(TOP_ID);
if (!top || top.type !== 'FRAME') return { error: 'top frame not found ' + TOP_ID };
const mutated = new Set();

// --- structure
let body = top;
while ('children' in body && body.children.length === 1 && body.children[0].type === 'FRAME') body = body.children[0];
let secs = [];
for (const c of body.children) {
  if (/^main/i.test(c.name) && 'children' in c && c.children.length > 1) secs.push(...c.children); else secs.push(c);
}
secs = secs.filter(n => n.type === 'FRAME' && n.visible);
const headingOf = n => {
  const texts = n.findAllWithCriteria({ types: ['TEXT'] }).filter(t => typeof t.fontSize === 'number' && /[A-Za-z]{3}/.test(t.characters));
  if (!texts.length) return '';
  const t = texts.reduce((a, b) => (b.fontSize > a.fontSize ? b : a));
  return t.characters.replace(/\s+/g, ' ').trim().replace(/[.!?]$/, '').replace(/^(.{0,44}\S*).*$/, '$1');
};
top.name = `${COMPANY}: Redesign`; mutated.add(top.id);
if (body !== top) { body.name = 'Page'; mutated.add(body.id); }
const isNav = n => /header|nav/i.test(n.name) && n.height < 160;
const footerIdx = secs.findIndex(n => /footer/i.test(n.name));
const navIdx = secs.findIndex(isNav);
const content = secs.filter((n, i) => i !== footerIdx && i !== navIdx && i > navIdx && n.height >= 160);
secs.forEach((n, i) => {
  let nm = null;
  if (i === navIdx) nm = 'Nav';
  else if (i === footerIdx) nm = 'Footer';
  else if (n === content[0]) nm = `Hero — ${headingOf(n)}`;
  else if (n === content[content.length - 1]) nm = 'Final CTA';
  else if (content.includes(n)) nm = `Section — ${headingOf(n)}`;
  else if (i < navIdx) nm = 'Announcement bar';
  if (nm) { n.name = nm; mutated.add(n.id); }
});

// --- fonts: >700 weights → Bold, arrows → Inter
const HEAVY = /^(Black|Extra ?Bold|Heavy)/i, ARROWS = /[↗↘↙↖→←↑↓⟶]/;
const interStyle = s => ({ SemiBold: 'Semi Bold', ExtraBold: 'Extra Bold', ExtraLight: 'Extra Light' }[s] || s);
const fonts = {}, fixes = [];
for (const t of top.findAllWithCriteria({ types: ['TEXT'] })) {
  for (const s of t.getStyledTextSegments(['fontName'])) {
    const f = s.fontName, k = `${f.family}/${f.style}`;
    fonts[k] = (fonts[k] || 0) + 1;
    let target = null;
    if (HEAVY.test(f.style)) target = { family: f.family, style: 'Bold' };
    if (ARROWS.test(s.characters) && s.characters.trim().length <= 2 && f.family !== 'Inter') target = { family: 'Inter', style: interStyle(target ? 'Bold' : f.style) };
    if (!target) continue;
    try {
      await figma.loadFontAsync(f); await figma.loadFontAsync(target);
      t.setRangeFontName(s.start, s.end, target); mutated.add(t.id);
      fixes.push(`${t.id} "${s.characters.slice(0, 12)}" ${k} → ${target.family}/${target.style}`);
    } catch (e) { fixes.push(`FAILED ${t.id} ${k}: ${e.message}`); }
  }
}

// --- position + hug
const before = page.children.find(n => n.name.startsWith('Before:'));
top.x = before ? before.x + before.width + 200 : top.x; top.y = before ? before.y : top.y;
if (top.layoutMode !== 'NONE') top.layoutSizingVertical = 'HUG';

const zeroGapGrids = top.findAll(n => n.type === 'FRAME' && n.layoutMode === 'GRID' && n.gridColumnGap === 0 && n.children.length > 1)
  .map(n => `${n.id} ${n.name}`);
return {
  mutatedNodeIds: [...mutated], sections: secs.map(n => `${n.id} ${n.name}`),
  fonts, fixes, zeroGapGrids, top: { x: top.x, w: top.width, h: Math.round(top.height) },
};
