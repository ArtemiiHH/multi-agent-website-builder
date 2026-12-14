# RATLOG: direction "Launch manifest"

**Reference brief:** `references/chargeflow.io.md`. Its patterns are huge uppercase headlines with crushed line-height that end in a full stop, a dotted "circuit" line system, black → white → black pacing, two accents with strict jobs, and two-tone grey/white copy. This suits a rocket company: it is engineering-serious, cinematic and confident. RATLOG's own black and orange palette already matches that colour *strategy*.

**Content sources:**
- `content.json`, `audit.md`, `pages/home.txt`.
- `pages/archived-2026-10-16-home.txt`, their own earlier copy, which had the "Book a call" CTA.
- **Do NOT use `pages/_offsite-yc-profile.txt` facts** (the $3.8B figure, SPRIND, 20 t, 90% fewer parts, 2030). They are not on the site and one of them contradicts it.

**Assets:**
- `assets/ratlog-logo.png`: white wordmark, dark backgrounds only.
- `assets/yc-launch-video-thumb.jpg`: the thermal hot-fire shot. Text is baked into the image, so crop it with `object-fit: cover` and `object-position` to avoid the text, or let the text sit under a dark gradient band.
- The four founder photos and `assets/y-combinator.svg`.

## Layout plan (1440 wide)
1. **Nav (black).**
   - Left: the logo at about 28px tall.
   - Centre: uppercase 13px links: MISSION · PROBLEM · VEHICLE · TEAM.
   - Right: a solid orange pill "BOOK A CALL ↗" (primary CTA everywhere).
2. **Hero (black, about 860px).**
   - A small eyebrow pill: "BACKED BY Y COMBINATOR · F26" with the YC mark.
   - A centred uppercase H1 at 104px, line-height 0.85: "REUSABLE / HEAVY-LIFT. / BY THE KILOGRAM." (built from their copy: "reusable heavy-lift rockets" and "Launch capacity sold by the kilogram").
   - A grey subhead with white key phrases: "We're building **reusable heavy-lift rockets** to make access to space more affordable and more available: **launch capacity sold by the kilogram, shaped around your mission.**"
   - Buttons: "BOOK A CALL ↗" (orange) and "WATCH THE HOT-FIRE ↗" (15% white; links to their YouTube video).
   - Below, a full-width dotted-line frame holds the thermal hot-fire image as a wide 21:9 crop, with a mono caption "FIRST SUCCESSFUL HOT-FIRE TEST COMPLETED".
3. **Proof strip (black).** Three big stats in a dotted-divider row:
   - "$400M+" with "in Launch Reservation Agreements";
   - "HOT-FIRED" with "First successful hot-fire test completed";
   - "YC F26" with "Backed by Y Combinator".
   The numbers are in orange.
4. **White chapter: the problem.** "NO LAUNCH. / NO REVENUE." The second line is in the accent colour, adapted for white (a darker orange #d4570a for contrast), or as an orange underline.
   - The supporting sentence: "Your satellite is ready. Your launch slot isn't."
   - A 3-column dotted grid of the three problems, each with a 28px uppercase H3 and their real copy.
5. **White chapter: the solution.** "A BUS TO SPACE. BUILT FOR HEAVY LIFT."
   - Explain the offer as a dotted-line "circuit" diagram: YOUR PAYLOAD → PRICED PER KG → SHAPED AROUND YOUR MISSION → REUSABLE HEAVY-LIFT. Use small orange diamond nodes and short real phrases.
   - Add a "mission spec" card that is clearly a form-style placeholder, with fields: Payload mass `[kg]`, Target orbit `[orbit]`, Earliest launch window `[date]`.
   - Tag that card in mono: "ILLUSTRATIVE · TELL US YOUR MISSION". It invites the buyer to qualify themselves without inventing specs.
6. **Back to black: the team.** "THE PEOPLE BEHIND THE MISSION."
   - Subhead: "From propulsion and avionics to business. One team building the next path to orbit."
   - Four cards with real photos (grayscale is fine, applied to the image itself; no CSS filter, so leave the colour as is if unsure), name, title and LinkedIn ↗.
7. **Final CTA (black, dotted connector dropping into it).** "YOUR MISSION. / YOUR TERMS." This flips their own "Your mission. Their terms." line.
   - Sub: "Tell us your payload and the orbit you need. We'll shape the launch around it."
   - Buttons: "BOOK A CALL ↗" (orange) and "EMAIL THE TEAM" (secondary). Company @ratlog.space addresses are already public on their site, so the secondary button may link to charlie.weise@ratlog.space. Don't print the addresses as text in the hero.
8. **Footer (black).** Logo, "Reusable heavy-lift rockets. Backed by Y Combinator.", the links Mission / Problem / Solution / Team / YouTube, and "© RATLOG 2026".

## Type
- **Headings:** Archivo 800, uppercase, -0.02em, line-height 0.85–0.9. Sizes: H1 104, H2 64, H3 28, stats 64.
- **Body:** Inter 400/500 at 16/1.55; lead 20.
- **Labels:** IBM Plex Mono 12px, written in uppercase in the text itself (keeps their "01 / …" label habit).

## Palette
- Black #000 base, off-white #f4f4f2 for the white chapter, muted text #929292 on black, lines #252525.
- **Orange #ff7922 is the ONLY action colour:** buttons, diagram nodes, stat numbers.
- **Second accent:** a cool steel-blue-grey #9fb3c8, used only for the big promise punchlines on black. No second loud colour.

## Fixes audit items
1 (no CTA: "Book a call" is in the nav, hero and final CTA), 2 (logo-only hero), 3 (buried proof), 4 (no product imagery: the hot-fire shot leads), 5 (thin offer: the mission diagram and spec card), 6 (credibility: proof strip, team), 7 (system fonts).

## Hard rules
- Only the three on-site proof points. No customer or partner names.
- No off-site YC facts.
- No invented payload, orbit or date specs: use placeholders in the spec card.
- No invented testimonials. If you add a quote slot, mark it `[Customer quote]`.
