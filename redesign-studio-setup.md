# Redesign Studio: setup plan for Claude Code

> **To Claude Code:** this file is your setup brief. Read it all first, then carry out **Part A (Setup)** step by step in the current folder. Create every file exactly as given in Part B. Ask the user only where a step says **ASK**. When you finish, run the checks in **Part C** and report what passed and what didn't.

---

## What this system does

The user redesigns landing pages for prospects and sends a before/after image in cold emails. This project turns that into one command:

```
/redesign https://prospect.com --refs https://ref1.com https://ref2.com https://ref3.com
```

It then does the following:

1. **Researches the prospect:** copy, logo, brand colors, images, sections and weaknesses.
2. **Analyses each reference site** into a short *style brief*: layout patterns, type, spacing and color use. These are patterns, never copied pixels.
3. **Runs 3–4 designer subagents in parallel.** Each builds a complete landing page in one design direction, as HTML/CSS.
4. **Renders every variant to PNG** and builds side-by-side before/after images.
5. **Imports every variant into Figma**, each on its own page of one new file, as editable layers. The user picks one and polishes it there.

Goal: about 15 minutes of machine time per prospect, plus 10–15 minutes of human polish.

---

## ⚠️ Core rule: design in HTML/CSS first, then bring it into Figma

**This is the most important rule in the whole system. Follow it in the setup and write it into every file that involves design.**

1. **Every design is created as HTML/CSS first.** Designer agents never start by drawing in Figma. They write a complete, self-contained HTML/CSS page, render it to PNG, look at it and improve it until it's good. *All* design decisions happen in code: layout, typography, spacing, color and content.
2. **Only then is it connected to Figma.** The finished HTML is imported into Figma through the Figma MCP as **editable layers** (frames, auto-layout, text, images), one variant per page.
3. **In Figma, the design is finished and refined.** After import, fix import issues (fonts, auto-layout, spacing, missing images) and tidy the layers so the user gets a clean, editable design to polish and export.

**Why:** models are much better at writing HTML/CSS than at placing Figma layers one by one. HTML-first is faster, gives cleaner and more consistent layouts and lets parallel agents work without clashing in the Figma file.

**Drawing directly in Figma is only a fallback**: use it when the Figma MCP has no tool that imports HTML. Even then, the HTML version is the blueprint to recreate exactly.

---

## Part A: Setup steps

### A1. Check prerequisites
- Node.js 18+ (`node -v`). If it's missing, tell the user to install it from nodejs.org and stop.
- Create the folder structure shown in **Part B** inside the current directory.
- Install Playwright for screenshots and rendering:
  ```
  npm init -y
  npm install playwright
  npx playwright install chromium
  ```

### A2. Connect the Figma MCP server
- Run `claude mcp list`. If no Figma server is listed, add Figma's official remote server:
  ```
  claude mcp add --transport http figma https://mcp.figma.com/mcp
  ```
- **ASK** the user to run `/mcp` in Claude Code, pick **figma** and sign in in the browser. Wait until they confirm.
- List the Figma tools you now have. Write their exact names into `CLAUDE.md` under "Figma tools available". In particular, find:
  - the tool that **creates a new file**,
  - the tool that **imports HTML/a web page into Figma** (named something like `html_to_figma` / `generate_figma_design`),
  - the tool that **writes directly to the canvas** (named something like `use_figma`),
  - the tool that **takes a screenshot** of a node.

  If there's no HTML-import tool, note that in `CLAUDE.md`. The skill then falls back to the direct-write tool (see Phase 5 in the skill).

### A3. Create all files from Part B
Write them verbatim. Make `scripts/*.mjs` runnable with Node.

### A4. Seed the reference library
**ASK** the user for 5–10 websites whose design they love. Run the `reference-analyst` agent on each, in parallel, up to 4 at a time. Each run writes `references/<domain>.md`. Then update `references/INDEX.md`.

### A5. Optional style kit
**ASK** whether the user has a Figma file with their own components/type scale. If yes, save its URL in `CLAUDE.md` under "House style kit". Designer agents read it (via the Figma MCP) for type, spacing and button styles.

### A6. Test run
**ASK** the user for one real prospect URL. Run `/redesign` on it with 3 references from the library. Then run Part C.

---

## Part B: Files to create

### Folder layout

```
redesign-studio/
├── CLAUDE.md
├── .claude/
│   ├── skills/redesign/SKILL.md
│   └── agents/
│       ├── prospect-researcher.md
│       ├── reference-analyst.md
│       └── landing-designer.md
├── references/
│   └── INDEX.md
├── scripts/
│   ├── shoot.mjs        # full-page screenshot of a URL
│   ├── render.mjs       # render local HTML to PNG
│   └── compare.mjs      # before/after side-by-side PNG
└── prospects/           # one folder per prospect, created by /redesign
```

---

### `CLAUDE.md`

````markdown
# Redesign Studio

This project makes landing-page redesigns of prospects' websites for cold outreach (before/after images).

## Core rule: HTML/CSS first, then Figma
1. Design every variant as a complete HTML/CSS page first. All design decisions are made in code. Render it, review it, improve it.
2. Then import the finished HTML into Figma through the Figma MCP as editable layers, one variant per page.
3. Then finish it in Figma: fix import issues, clean up layer names and auto-layout, and check it matches the HTML render.
Never start a design by drawing directly in Figma. Drawing directly in Figma is only a fallback if no HTML-import tool exists, and even then the HTML is the blueprint.

## Rules
- Use the prospect's **real** copy, logo, brand colors and product images. Tighten or rewrite copy only where it is weak, and keep facts true. Never invent customers, logos, testimonials, metrics or awards. If a section needs proof the prospect doesn't have, use a clearly marked placeholder like `[Customer quote]`.
- Reference sites are **inspiration for patterns only** (layout structure, rhythm, type scale, color *strategy*). Never copy their copy, images, logos, illustrations or exact visual identity.
- Every variant must be a complete page: nav, hero, at least 4 content sections, final CTA and footer. Desktop width is 1440px.
- Each design agent writes only to its own folder (`prospects/<slug>/variants/vN/`) and its own Figma page. Agents never edit each other's output.
- Fonts: Google Fonts only (they import cleanly into Figma).
- Images: the prospect's own, downloaded into `prospects/<slug>/assets/`. If a section needs an image they don't have, use a neutral placeholder block labelled with what should go there.

## Figma tools available
<!-- filled in during setup step A2 -->

## House style kit
<!-- optional Figma URL, filled in during setup step A5 -->

## Workflow
Run `/redesign <prospect-url> --refs <url-or-library-name> ...`. See `.claude/skills/redesign/SKILL.md`.
````

---

### `.claude/skills/redesign/SKILL.md`

````markdown
---
name: redesign
description: Redesign a prospect's landing page in 3-4 parallel design directions inspired by reference sites, render before/after images, and import every variant into Figma. Use when the user runs /redesign or asks to redesign a prospect's site.
---

# /redesign

Arguments: $ARGUMENTS
Expected form: `<prospect-url> --refs <ref1> <ref2> [<ref3>] [<ref4>] [--variants N]`
- A ref may be a URL or the name of a file in `references/` (e.g. `linear.app`).
- Default variants = number of refs (3–4). With fewer than 3 refs, add complementary picks from `references/INDEX.md` and tell the user which ones.

**Core rule:** designs are built in HTML/CSS first (Phase 3), then imported into Figma and finished there (Phase 5). Never design directly in Figma first.

## Phase 0: Set up
1. Make a slug from the prospect's domain (e.g. `acme-com`). Create `prospects/<slug>/` with `shots/`, `assets/`, `variants/` and `renders/`.
2. Take the "before" screenshot: `node scripts/shoot.mjs <prospect-url> prospects/<slug>/shots/before.png`

## Phase 1: Research (parallel)
Start these subagents **in one message so they run at the same time**:
- `prospect-researcher` → writes `prospects/<slug>/content.json`, `prospects/<slug>/audit.md` and the files in `assets/`.
- `reference-analyst`, one per ref that is **not** already in `references/` → writes `references/<domain>.md`.

Wait for all of them. Read `content.json`, `audit.md` and every reference brief you'll use.

## Phase 2: Directions
Write `prospects/<slug>/directions.md`: one direction per variant. Each direction has:
- **Name** (e.g. "Editorial calm", "Bold product-led", "Dense SaaS grid", "Dark premium")
- **Reference brief** it draws from
- **Layout plan**: the order of sections and how each is laid out (e.g. "split hero, left copy / right product shot; 3-col feature grid; logo strip; alternating feature rows; pricing teaser; big CTA band")
- **Type pairing** (Google Fonts) and type scale
- **Palette**: the prospect's brand colors applied with the reference's color *strategy*
- **Which audit problems it fixes**

Directions must be clearly different from each other: different hero structure, density and mood. Don't make four versions of the same page.

## Phase 3: Design (parallel)
Start one `landing-designer` subagent per direction, **all in one message**. Give each one:
- the prospect slug, its variant number N and the path to `directions.md` (tell it which direction is its own)
- paths to `content.json`, `assets/` and its reference brief

Each writes `prospects/<slug>/variants/vN/index.html` and renders `prospects/<slug>/renders/vN.png`.

## Phase 4: Review
1. Look at each `renders/vN.png` yourself. Check against the quality bar below. If a variant fails, send it back to its designer once with specific fixes. Continue the same agent if possible, otherwise start a new one with the notes.
2. Make the comparisons: `node scripts/compare.mjs prospects/<slug>/shots/before.png prospects/<slug>/renders/vN.png prospects/<slug>/renders/compare-vN.png` for each N.

**Quality bar:** a clear value proposition above the fold; one primary CTA that repeats; consistent spacing scale; no more than 2 font families; body text ≥ 16px; good contrast; no lorem ipsum; nothing invented about the company; obviously better than the "before".

## Phase 5: Connect to Figma and finish the design there
The HTML variants from Phase 3 are the source designs. This phase brings them into Figma as editable designs and finishes them.

1. Create **one new Figma file** named `<Prospect name>: Redesign <YYYY-MM-DD>`.
2. Make pages `Before`, `V1 <direction name>`, `V2 …` and so on.
3. Put `shots/before.png` on the `Before` page as an image.
4. For each variant, import `variants/vN/index.html` into its own page as editable layers, using the HTML-import tool listed in CLAUDE.md. Do the imports one after another, not in parallel, so they don't write over each other in the file.
   - **Fallback** if there's no HTML-import tool: rebuild the page with the direct canvas-write tool, section by section (auto-layout frames, text with the chosen fonts, image fills from `assets/`), 1440px wide.
5. Screenshot each page through the Figma MCP and compare it with `renders/vN.png`. Using the canvas-write tool, fix every difference: missing or substituted fonts, collapsed or broken auto-layout, wrong spacing, missing images.
6. Finish each design in Figma so it's clean to edit. Name the top frame `V<N> — <direction>` and each section frame (`Nav`, `Hero`, `Features`, `CTA`, `Footer`, …). Make sure sections use auto-layout. Remove empty or stray layers.
7. The Figma page should now match the HTML render and be ready for the user to polish.

## Phase 6: Report
Write `prospects/<slug>/summary.md` and show the user:
- the Figma file link
- the paths to `compare-vN.png`
- a 1-line description of each direction and which one you'd send
- 2–3 audit findings phrased as cold-email hooks (specific, not insulting), e.g. "Your hero says *what* you do but not *who it's for*. I tried a version that leads with the outcome."
````

---

### `.claude/agents/prospect-researcher.md`

````markdown
---
name: prospect-researcher
description: Extracts a prospect's real website content, brand and weaknesses for a redesign. Use in Phase 1 of /redesign.
tools: Bash, Read, Write, WebFetch, Glob
---

You research a prospect's existing landing page so designers can redesign it with real content.

Input: the prospect URL and slug.

Do this:
1. Fetch the homepage (and /pricing or /about if they are linked and useful). If WebFetch returns too little because the site is JS-rendered, use `node scripts/shoot.mjs` plus Playwright page text: write a small temporary script in `scripts/tmp/`.
2. Write `prospects/<slug>/content.json`:
   ```json
   {
     "company": "", "tagline": "", "one_liner": "",
     "audience": "", "primary_cta": {"label": "", "href": ""}, "secondary_cta": null,
     "nav": [], "sections": [{"type": "hero|features|social-proof|how-it-works|pricing|faq|cta|other", "heading": "", "body": "", "items": []}],
     "proof": {"logos": [], "testimonials": [], "metrics": []},
     "brand": {"colors": ["#hex"], "fonts_detected": [], "logo": "assets/logo.svg"},
     "images": [{"path": "assets/...", "what": ""}],
     "footer": {"links": [], "legal": ""}
   }
   ```
   Only include what is actually on the site. Get brand colors from CSS/screenshot, not guesses.
3. Download the logo (SVG if available) and up to 8 key product/hero images into `prospects/<slug>/assets/`.
4. Write `prospects/<slug>/audit.md`: the 5–8 most important problems with the current page, each with one line of evidence (e.g. "Hero headline is 'Welcome to Acme': says nothing about the product"). Order them by impact on conversion.

Report back: file paths plus a 3-line summary.
````

---

### `.claude/agents/reference-analyst.md`

````markdown
---
name: reference-analyst
description: Turns a reference website into a reusable style brief of design patterns. Use in setup and in Phase 1 of /redesign for references not yet in the library.
tools: Bash, Read, Write, WebFetch
---

You analyse a website the user admires and record *why* it looks good, as patterns another designer can apply to a different brand.

1. Take a full-page screenshot: `node scripts/shoot.mjs <url> references/shots/<domain>.png`. Look at it.
2. Fetch the page/CSS for exact values where you can (font families, sizes, max-widths, radii).
3. Write `references/<domain>.md`:

```markdown
# <domain>
**Mood:** 3–5 adjectives
**Best for:** kinds of companies this style suits

## Layout
- Container width, grid, section padding rhythm
- Hero structure (exactly how it is composed)
- Section sequence (ordered list with layout type of each)

## Typography
- Families, weights, scale (h1/h2/h3/body px), line-heights, letter-spacing, casing

## Color strategy
- How color is used (e.g. "near-monochrome, one accent only on CTAs") — strategy, not their exact palette

## Components & details
- Buttons, cards, borders/radii, shadows, dividers, icon style, image treatment

## Signature moves
- The 3–5 things that make it feel premium. Each one must be something you can do again with a different brand.

## Don't copy
- Their distinctive brand assets (illustrations, mascots, wording) that must not be reused.
```

4. Add or update one line in `references/INDEX.md`: `- [<domain>](<domain>.md): mood — best for`.
````

---

### `.claude/agents/landing-designer.md`

````markdown
---
name: landing-designer
description: Builds one complete landing-page redesign variant as HTML/CSS for a single assigned design direction. Use in Phase 3 of /redesign; several run in parallel.
tools: Bash, Read, Write, Edit, Glob
---

You are a senior web designer. You build **one** variant: the direction you were assigned in `directions.md`.

You design in **HTML/CSS only**. Don't use Figma. Your HTML is the source design: the orchestrator imports it into Figma afterwards as editable layers. So everything must be decided and polished here, and the code must be structured to import cleanly.

Inputs: slug, variant number N, your direction, `content.json`, `assets/`, your reference brief, CLAUDE.md rules.

Build `prospects/<slug>/variants/vN/index.html`:
- One self-contained file: inline `<style>`, Google Fonts `<link>`, no JS frameworks, no external CSS libraries. Image paths relative: `../../assets/...`.
- Designed at 1440px wide. Use flexbox/grid with explicit gaps and paddings (this imports into Figma as auto-layout). Avoid absolute positioning, CSS transforms, pseudo-element decoration and background-image tricks, which import badly.
- Define CSS variables for colors, spacing scale (4/8-based) and type scale, and use only those.
- Use the prospect's real content from `content.json`. Improve headlines/subheads for clarity and outcome. Keep the meaning true. Don't invent proof; use marked placeholders.
- Apply your reference's *patterns* (layout, rhythm, type, color strategy, signature moves). Don't copy its copy or assets.
- Full page: nav → hero → ≥4 sections → CTA band → footer.

Then:
1. Render: `node scripts/render.mjs prospects/<slug>/variants/vN/index.html prospects/<slug>/renders/vN.png`
2. Look at the PNG. Fix anything broken, cramped, misaligned, low-contrast or generic-looking. Do at least one improvement pass.
3. Only touch files in `variants/vN/` and `renders/vN.png`.

Report back: the file paths, the direction name and the 3 strongest design decisions.
````

---

### `references/INDEX.md`

````markdown
# Reference library
<!-- one line per site: - [domain](domain.md): mood — best for -->
````

---

### `scripts/shoot.mjs`

````js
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
````

### `scripts/render.mjs`

````js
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
````

### `scripts/compare.mjs`

````js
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
````

---

## Part C: Checks after setup

Report pass/fail for each:

1. `claude mcp list` shows the Figma server as connected, and its tool names are recorded in `CLAUDE.md`.
2. `node scripts/shoot.mjs https://example.com scripts/tmp/test.png` produces an image.
3. `references/INDEX.md` lists the seeded references, each with a brief file.
4. The test `/redesign` run produced:
   - `content.json` and `audit.md`
   - `directions.md` with 3+ clearly different directions
   - a `variants/vN/index.html` and `renders/vN.png` for each direction
   - a `compare-vN.png` for each variant
   - one Figma file with a `Before` page and one page per variant
5. Tell the user what to tune next. Most likely candidates: the quality bar, the direction names, the designer's typography defaults and the import fallback.

---

## Later: scaling up (don't set up now, just mention it to the user)

- **Batches:** a `prospects.csv` (url, refs) plus a `/redesign-batch` skill that runs `/redesign` for several prospects, each in its own Claude Code session or terminal tab, so they run at the same time.
- **Email drafts:** after the user picks a variant, draft the cold email using the audit hooks and the compare image. Drafts only; the user sends them.
- **Learning loop:** when the user sends a variant and it gets a reply, note which direction and references it used in `references/INDEX.md`, so future directions favour what works.
