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
