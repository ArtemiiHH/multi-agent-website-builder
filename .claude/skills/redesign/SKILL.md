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

## Phase 0: Set up (for every prospect)
1. Make a slug from each domain (e.g. `acme-com`). Create `prospects/<slug>/` with `shots/`, `assets/`, `design/` and `renders/`.
2. Take each "before" screenshot. Run them in parallel; they are independent:
   `node scripts/shoot.mjs <url> prospects/<slug>/shots/before.png`
3. Make one batch id: `YYYY-MM-DD-<short-name>` (e.g. `2026-12-14-batch1`).

## Phase 1: Research (parallel)
Start these **in one message so they run at the same time**:
- One `prospect-researcher` per prospect. Each writes `prospects/<slug>/content.json`, `audit.md` and `assets/`.
- One `reference-analyst` per given ref URL that is **not** already in `references/`. Each writes `references/<domain>.md`. Tell analysts not to edit `INDEX.md`; you add their lines yourself so parallel writes don't clash.

Wait for all of them. Read every `content.json` and `audit.md`.

## Phase 2: One direction per prospect
1. **Pick a reference for each prospect.**
   - Use the user's pairing if they gave one.
   - Otherwise pick the best fit from `references/INDEX.md` (or the `--refs` pool) by matching each brief's "Best for" line to the prospect's industry, audience and brand mood.
   - Prefer different references across the batch, so the four designs don't look alike, unless one reference clearly fits better.
   - Read the chosen brief.
2. **Write `prospects/<slug>/direction.md`** for each prospect. It has one direction:
   - **Name:** e.g. "Clinical blueprint".
   - **Reference brief:** which one it uses, and why it fits this company.
   - **Content sources:** `content.json`, plus any real copy from unlinked pages the researcher found (`pages/`).
   - **Layout plan:** the order of sections and how each is laid out.
   - **Type:** pairing (Google Fonts that Figma has, see CLAUDE.md) and scale.
   - **Palette:** the prospect's brand colours applied with the reference's colour *strategy*.
   - **Audit fixes:** which audit problems it fixes.
   - **Hard rules for this prospect:** what not to claim, what's placeholder-only, contact details not to show.

## Phase 3: Design (parallel, one designer per prospect)
Start one `landing-designer` per prospect, **all in one message**. Give each one:
- its slug and the path to its `direction.md`;
- the paths to `content.json`, `audit.md`, `assets/`, `pages/` (if any) and its reference brief.

Each writes `prospects/<slug>/design/index.html` and renders `prospects/<slug>/renders/design.png`.

## Phase 4: Review
1. Look at each `renders/design.png` yourself. Slice tall renders into viewport-sized pieces so you actually see every section. Check against the quality bar below.
   - If a design fails, send it back to its designer once with specific fixes. Continue the same agent if possible.
   - Check that the fonts exist in Figma before importing (see CLAUDE.md).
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
4. **Import each design** into its company page:
   - First run `node scripts/inline.mjs prospects/<slug>/design/index.html prospects/<slug>/design/figma.html`.
   - Then call `html_to_figma` with `nodeId` = the page id and POST `figma.html`.
   - Do the imports one after another, not in parallel.
   - Place the design frame 200px to the right of the Before frame.
   - **Fallback** if there's no HTML-import tool: rebuild the page with `use_figma`, section by section, at 1440px wide.
5. **Check each import against `renders/design.png`.**
   - Read back the fonts used and compare them to the design's fonts. Screenshot the frame and slice it to compare section by section.
   - Fix every difference with `use_figma`: substituted fonts, broken auto-layout, spacing, missing images.
6. **Finish each design so it's clean to edit.**
   - Name the top frame `<Company>: Redesign` and the wrapper `Page`.
   - Name each section frame: `Nav`, `Hero — …`, `Section — …`, `Final CTA`, `Footer`.
   - Set the top frame to hug its content's height. Remove empty or stray layers.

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
