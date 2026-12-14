---
name: redesign
description: Redesign a batch of prospects' landing pages, one design per company, built in parallel by designer agents (one per prospect) using patterns from the reference library. Renders before/after images and imports every design into one Figma file, one page per company. Use when the user runs /redesign or asks to redesign one or more prospects' sites.
---

# /redesign

Arguments: $ARGUMENTS
Expected form: `<url1> [<url2> <url3> <url4> ...] [--refs <ref> ...]`
- **One design per prospect URL.** Four URLs give four designs for four different companies. A single URL also works.
- **Pairing a reference with a prospect:** write `<url>=<ref>`, e.g. `acme.com=stripe.com`. A ref is a file name in `references/` (e.g. `stripe.com`) or a URL to analyse first.
- **`--refs <ref> ...`:** a pool to pick from for prospects without a paired ref.
- **No refs given:** pick from `references/INDEX.md` (see Phase 2).
- **Batch size:** up to 4 prospects run at once. With more, work in waves of 4.

**Core rule:** designs are built in HTML/CSS first (Phase 3), then imported into Figma and finished there (Phase 5). Never design directly in Figma first.

## Resume and stage ownership

Start a new batch with a distinct ID. On continuation, reuse its ID from `prospects/_batches/`. Run `node scripts/checkpoint.mjs list BATCH` for the inventory. The batch manifest is a directory of atomic JSON records, one per stage. Each stage has one writer. Before starting it run `check`, and after verifying success run `done` with the same inputs and values plus all output paths or remote IDs. A current record skips the work. On failure keep the last successful record. For older batches without records, inspect existing artifacts and Figma links and adopt verified work before creating anything. A new batch or explicit refresh fetches the live sources again.

Example (from repository root, with the batch and prospect substituted):
```sh
node scripts/checkpoint.mjs check BATCH SLUG.compare --in prospects/SLUG/shots/before.png --in prospects/SLUG/renders/design.png --in scripts/compare.mjs
node scripts/checkpoint.mjs done BATCH SLUG.compare --in prospects/SLUG/shots/before.png --in prospects/SLUG/renders/design.png --in scripts/compare.mjs --out prospects/SLUG/renders/compare-fold.png --out prospects/SLUG/renders/compare.png
```

Record these boundaries independently. Use repeated `--in` for local inputs, `--value` for URLs, selected references, user instructions and settings, and `--out` for each output file or directory.

| Stage | Inputs | Outputs |
|---|---|---|
| Before / extract (separate stages) | URL, capture or extractor script | before.png / extraction JSON |
| Reference | reference URL and analyst instructions | brief and screenshot |
| Research | extraction, before image, researcher instructions | content, audit, assets, supplementary pages and research handoff |
| Design | research outputs, chosen reference brief, designer instructions, CLAUDE.md and user direction | direction, HTML, render and design handoff |
| Compare / inline (separate stages) | comparison inputs above / HTML, assets and inline script | comparisons / figma.html |
| Figma file / company page | batch identity / file key and company | fileKey / pageId |
| Before upload / HTML import | destination page ID and corresponding local artifact | beforeId / designId |
| Figma finish | remote IDs, render and design handoff | verified frame ID |
| Report | handoffs, direction, comparisons and verified IDs | company summary then batch index |

For each remote operation persist its ID immediately, e.g. `--remote fileKey=KEY`. On resume inspect stored IDs in Figma. If a request may already have succeeded, reconcile the named file, page or frame before retrying. Reuse an existing destination when an input changes. Do not fork another file on retry.

## Phase 0: Set up (for every prospect)
1. Make a slug from each domain (e.g. `acme-com`). Create `prospects/<slug>/` with `shots/`, `assets/`, `design/` and `renders/`.
2. Take each "before" screenshot. Run them in parallel; they are independent:
   `node scripts/shoot.mjs <url> prospects/<slug>/shots/before.png`
3. Make one batch id: `YYYY-MM-DD-<short-name>` (e.g. `2026-12-14-batch1`).

## Phase 1: Research (parallel)
Start these **in one message so they run at the same time**:
- One `prospect-researcher` per prospect. Each writes `prospects/<slug>/content.json`, `audit.md` and `assets/`.
- One `reference-analyst` per given ref URL that is **not** already in `references/`. Each writes `references/<domain>.md`. Tell analysts not to edit `INDEX.md`; you add their lines yourself so parallel writes don't clash.

Read only the short research handoffs for reference selection. Leave detailed evidence with the designer.

## Phase 2: One direction per prospect
1. **Pick a reference for each prospect.**
   - Use the user's pairing if they gave one.
   - Otherwise pick the best fit from `references/INDEX.md` (or the `--refs` pool) by matching each brief's "Best for" line to the prospect's industry, audience and brand mood.
   - Prefer different references across the batch, so the four designs don't look alike, unless one reference clearly fits better.
   - Give the selected brief path and any user constraints to the designer.

## Phase 3: Direction and design
Start one landing-designer per pending prospect in parallel. Give it the batch ID, slug, selected reference and handoff paths. The designer owns direction.md, HTML, render, full-page review and the design checkpoint. It reads its own research files directly.

## Phase 4: Review
1. Read only each design handoff (≤10 lines) and the `compare-fold.png` images, together, for differentiation, CTA clarity and obvious defects. **Do not open full-page renders or `compare.png`**: tall images are the biggest token cost in a run. Open a half-scale tile (`node scripts/tiles.mjs … --from --to`) only when a handoff flags a specific section. Send specific fixes to the same designer and refresh affected outputs and checkpoints.
2. Make two comparisons per prospect:
   - **Above the fold, for emails:**
     `node scripts/compare.mjs prospects/<slug>/shots/before.png prospects/<slug>/renders/design.png prospects/<slug>/renders/compare-fold.png 690`
   - **Full length:**
     `node scripts/compare.mjs prospects/<slug>/shots/before.png prospects/<slug>/renders/design.png prospects/<slug>/renders/compare.png`

**Quality bar:**
- A clear value proposition above the fold.
- One primary CTA that repeats.
- A consistent spacing scale.
- No more than 2 font families, plus one mono for labels.
- Body text ≥ 16px.
- Good contrast.
- No lorem ipsum.
- Nothing invented about the company.
- Obviously better than the "before".
- Not interchangeable with the other designs in the batch.

## Phase 5: Connect to Figma and finish the designs there
1. Create **one Figma file for the batch**, named `Redesigns <YYYY-MM-DD>: <Company A>, <Company B>, …`.
2. With `use_figma`, rename the first page and create one page per company, named after the company (e.g. `Archangel Health`).
3. **On each company page**, put `shots/before.png` as an image frame named `Before: <domain>`. Upload it with `upload_assets` and `currentPageId` set to that page.
4. **Import, check and finish each design.** Do the imports one after another, not in parallel. Per company:
   1. Call `html_to_figma` with `nodeId` = the page id, then run
      `scripts/figma-import.sh <batch> <slug> <pageId> <submitUrl>`. It inlines the HTML, POSTs it, records the inline and import checkpoints and prints the new top frame id.
   2. Run the finish pass: send `scripts/figma/finish.js` to `use_figma` with `__PAGE__`, `__TOP__` and `__COMPANY__` filled in (sed them into a scratch copy). It is prebuilt to the figma-use rules. It positions the frame 200px right of the Before frame, sets hug height, and names `<Company>: Redesign`, `Page`, `Nav`, `Hero — …`, `Section — …`, `Final CTA` and `Footer`. It maps weights above 700 to Bold, moves arrow glyphs to Inter, and returns fonts, fixes and zero-gap grids. Check that `fonts` lists only the design's families. Fix any zero-gap grid against the CSS.
   3. Check visually without looking: `get_screenshot` of the top frame (maxDimension ≥ frame height), curl it to the scratchpad, then run
      `node scripts/diff.mjs prospects/<slug>/renders/design.png <screenshot.png> <scratch>/diff-<slug>`.
      Minor regions (text rewraps) are fine. Open only the `MAJOR` slices it writes, and fix those with `use_figma`.
   4. Record the finish checkpoint with the frame id.
   - Load the figma-use skill only when you write `use_figma` code beyond `finish.js`.
   - **Fallback** if there's no HTML-import tool: rebuild the page with `use_figma`, section by section, at 1440px wide.

## Phase 6: Report
1. Write `prospects/<slug>/summary.md` for each prospect with:
   - the direction and the reference it used;
   - the compare image paths;
   - 2–3 audit findings phrased as cold-email hooks (specific, not insulting);
   - the placeholders to fill;
   - anything that affects the pitch (e.g. an unlaunched new site found on their domain).
2. Write `prospects/_batches/<batch-id>.md`: one row per company with the Figma page, the compare-fold path and the best hook.
3. Show the user:
   - the Figma file link;
   - a table with one line per company (direction, reference, the `compare-fold.png` path);
   - any prospect that needs attention before outreach.
