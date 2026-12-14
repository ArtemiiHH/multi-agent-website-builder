# clay.com
**Mood:** playful, tactile, warm, confident, crafted
**Best for:** B2B SaaS that wants to feel friendly rather than corporate (growth/GTM, data and AI tools, workflow and automation platforms, no-code builders), brands with several product pillars to colour-code, and any company that can commission or already owns distinctive 3D/illustration art

Screenshots: `references/shots/clay.com.png` (full page, 1440 x ~10270; the cookie modal sits over the hero and first logo wall), `references/shots/clay.com-hero.png` (clean hero, banner dismissed).

## Layout
- **Container:** `container-regular` max-width **1280px**, centred in 1440 (80px side gutters). Text inside the big rounded panels is inset another 48px, so copy starts at x = 128. The nav is wider (1368px, 36px gutters).
- **Frame lines:** faint 1px vertical rules at x = 128 and x = 1312, plus faint 1px horizontal rules (`#F4F3F0`) between sections. They run down the white page like the margins of a blueprint, and every section "sits" inside that frame. Very subtle, but it makes the page feel engineered.
- **Grid:** 2-column 50/50 splits inside panels (text left, 592px art card right), centred single-column headings, and a 3-column bento for the resource cards. No visible 12-col grid.
- **Section padding:** a steady 64px top/bottom per section (`section_*` = 64/64, a few 48 or 96). The large headline blocks add their own ~64px inner padding, so the visible gap between sections is roughly 120–160px. Panel-to-panel spacing inside the feature stack is 0 (they overlap; see Signature moves).
- **Announcement bar (52px):** dark green strip with a white "label chip" (the campaign name in a white box, black text), a one-line stat in white, and a small lime pill CTA with an arrow. Close "x" at far right.
- **Nav (58px, floating):** a white bar with only its bottom corners rounded (about 24px), inset 36px from each viewport edge, so it hangs off the top like a tab. Logo left, 5 plain text links at 14px/500, right side: a tiny ⌘K search hint, a 1px vertical divider, "Log in" text link, a light-grey "Get a demo" button and a black "Start free trial" button (both 12px radius, 8px 16px padding, 14px). The nav stays sticky.
- **Hero (~1070px tall, full-bleed):**
  1. The background is a full-bleed looping video/3D scene (a sunny hilly landscape with clay-like toy machines) that fades into a solid deep-green colour block at the bottom (`#035D44`). The art takes the top ~60% of the hero; there is no text over the busy part.
  2. Text sits in the lower green band in a **two-column split**: left, a huge H1 (88px, 2 lines, near-white); right, a 24px/31px subhead (3 lines, max ~320px) above two buttons (white "Start free trial →" and lime "Get a demo →", both 18px/500, 12px radius, 9px 18px padding) and a tiny "or install directly with" line followed by three round integration icons.
  3. The next section (logo wall) starts as a big rounded panel that **overlaps the bottom of the hero** by ~230px, so the hero has no hard bottom edge.
- **Section sequence:**
  1. Announcement bar (full-bleed dark strip)
  2. Floating nav
  3. Hero: full-bleed art on top, colour band below with split headline/subhead + CTAs
  4. **Proof wall:** a light-grey (#F3F2ED-ish) panel with 48px radius overlapping the hero, holding 3 rows of white logo/quote/metric tiles (18px radius, 80px tall, 16px 20px padding) of mixed widths. Some tiles are logo only, some logo + metric ("2x demos from cold email"), some logo + short quote. The rows scroll sideways as marquees and fade out at the edges.
  5. **Use-case explorer:** centred 72px H2 + 2-line subhead, then a horizontal row of tab pills (grey #F4F3F0, 12px radius, 16px/500; active one filled lime), then a large faux product UI composition: a spreadsheet in the back with a highlighted row, plus 2 floating cards (a form on the left, an email preview on the right) overlapping its edges. Behind it all, a soft tinted rounded slab whose colour changes with the selected tab.
  6. **Prompt box:** centred 48px H3 "What do you want to…?", below it a big rounded (about 24px) white textarea with an animated typing placeholder, sitting on a grey tray with 3 suggestion chips and a black square arrow button. An interactive "try it" moment in the middle of a marketing page.
  7. **Feature stack (4 panels):** each pillar is a 1280px panel with 48px top radius, its own pastel background and matching dark text colour (blue, orange, lime, magenta families). Inside: left column = coloured eyebrow pill, 48px two-line H3 where the second line is in the pillar's accent colour, 16px body (max ~450px), then low on the column a stack of 3 overlapping round customer logos + a one-sentence customer result (14px, company name bold), then a coloured primary button + white secondary button. Right column = a 592 x 675 art card (24px radius) on a warm sand background. Panels stack and overlap each other like cards in a deck.
  8. **Wrap-up panel:** neutral grey panel (48px radius): eyebrow in plain coloured text (no pill), 2-line H3 left + 22px paragraph right, an underlined text CTA, then one wide 24px-radius art image that combines all four pillar objects (visual summary of the stack above).
  9. **Testimonials:** centred 48px H3, then a carousel of large video cards (~950px wide centre card, 24px+ radius, play button) with the neighbouring cards peeking in from both sides.
  10. **Resources bento:** centred 48px H3, then a 3-column bento of grey cards (~24px radius): mix of image-top cards, a dark photo card with white text overlay, a horizontal card (image left, text right). Each card: 12px uppercase tracked label (BLOG / LIVESTREAM), 24px/31px title, underlined text link with arrow.
  11. **Final CTA:** centred 44px H2 (2 lines), 16px reassurance line ("no credit card" type), black primary + outlined secondary button. Very quiet, on a near-white warm tint.
  12. **Footer:** a full-bleed 3D art scene (landscape again, this time a sea of colourful balls) acts as the background; the footer content is a 1280px grey card with 48px top radius sitting on top of it, so the art frames the card on three sides. 5 link columns with 12px/600 uppercase tracked headings, 14px links, a second row of columns, then a hairline divider, big logo left, copyright + credit line centre, square grey social icon buttons right.

## Typography
- **Family:** one variable grotesk for everything (Roobert, a paid font, weights 400/500/575/600). Google Fonts substitutes: **Inter Tight** (closest proportions, use 500 for display) or **Manrope** / **Figtree** for a slightly friendlier feel. Avoid serifs; the whole personality comes from one geometric-ish sans with tight tracking.
- **Scale (desktop):**
  - H1: 88px / 1.0, weight ~575, letter-spacing -0.04em (-3.5px)
  - H2 (section opener): 72px / 1.0, weight 500, -0.03em (-2.2px)
  - H3 (panel and section headings): 48px / 1.0, weight 500, -0.04em (-1.9px)
  - Final CTA H2: 44px / 1.1, weight 500, -0.02em
  - Card titles: 24px / 1.3, weight 400, normal tracking
  - Large lead text: 24px / 1.3, weight 400 (hero subhead); 22px on the wrap-up panel
  - Body: 16px / 1.4; small (customer result, captions): 14px / 1.3
  - Nav links: 14px / 1.5, weight 500
  - Eyebrows: 12px / 1.5, weight 600, uppercase, letter-spacing 3px (0.25em). Footer headings: 12px, 600, uppercase, 0.12em.
- **Line-height 1.0 on every big heading** and strong negative tracking. Headings are sentence case, never uppercase. `text-wrap: balance` on paragraphs.
- **Two-tone headings:** in feature panels the first line is in the dark pillar colour and the second line (the payoff) is in the pillar's saturated accent colour.

## Color strategy
- **White page, colour lives in contained panels.** The base is white with warm off-whites (#FEFDFB, #F4F3F0) for grey surfaces. Bright colour only appears inside rounded panels, art cards, tabs and buttons, so the page never feels loud even though it uses many hues.
- **One colour family per product pillar.** Each pillar gets a full set: a very pale tint for the panel background, a near-black tinted shade for text (dark navy, dark brown, dark olive, dark plum), a saturated accent for the second heading line, the eyebrow pill and the primary button. The same pillar colours reappear in the use-case tabs and the 3D objects, so colour is used as a navigation code.
- **Black is the default primary CTA** (nav and final CTA); a single acid lime is the "special" accent (announcement CTA, hero demo button, active tab). The hero itself is the one big saturated block (deep green) that grounds the page.
- Art cards sit on a warm sand/beige ground, which ties all the bright objects together.

## Components & details
- **Buttons:** 12px radius (not pills), 500 weight, small horizontal padding (16–18px), height ~40–47px. Arrow "→" icon after the label on primary CTAs. Pairs are always primary (filled) + secondary (white or light grey, or 1px black outline on white). Text CTAs are underlined with a thick light underline + arrow.
- **Panels:** 48px radius for section-level panels (logo wall, feature panels, wrap-up, footer card), 24px for art cards / video cards / resource cards / prompt box, 18px for logo tiles, 12px for buttons and tabs. A clear 4-step radius scale tied to size.
- **Eyebrow pill:** a filled pill in the accent colour with white tracked caps, plus 2–3 ghost "echo" circles trailing behind it in lighter tints (like the pill is moving). Distinctive and easy to restyle.
- **Customer proof inline:** a row of 3 small overlapping round logo badges (white, 36px) + one sentence with the company name in bold. Proof is embedded in every feature, not just a separate testimonial section.
- **Faux product UI:** spreadsheet + floating form/email cards with soft shadows and 1px light borders, built at real UI scale (13–14px text), one row highlighted in the accent colour. The product is shown as a believable composition, not a screenshot.
- **Shadows:** almost none on panels; only the floating UI cards have soft diffuse shadows. Depth comes from overlap and colour, not drop shadows.
- **Dividers:** hairline 1px frame lines in a warm light grey; footer divider the same.
- **Icons:** Phosphor icon set (thin, rounded), arrows in buttons; social icons in square 12px-radius grey tiles.
- **Imagery:** soft-lit 3D "clay toy" renders with matte materials and visible grain, on warm neutral sets. Real photos are used only for people (testimonial videos, team photo), with rounded corners.
- **Motion (from code):** hero is a background video, logo rows are marquees, the prompt box types itself, tabs swap the product scene, feature panels stack on scroll.

## Signature moves
1. **Stacked, overlapping colour panels.** Each feature is a 1280px card with a big (48px) top radius and its own pale tint; each one overlaps the one before it, so scrolling feels like flipping through a deck. The hero also hands off to the next section through an overlapping rounded panel instead of a straight edge. Reuse: give every major section a rounded tinted container and let it overlap the previous one by 24–230px.
2. **Colour-coded pillars with a full tint/shade/accent set.** One hue per product area, used across panel background, dark text tint, two-tone heading, eyebrow pill, primary button and tabs. The page uses many colours but stays coherent because each one has a strict role. Reuse: pick 3–5 hues from the prospect's palette (or derive tints of one brand colour) and map one to each offer.
3. **Hero where art and text never fight.** Full-bleed artwork on top, fading into a solid brand colour band where a huge split headline + CTA block sits. Reuse: put the prospect's best visual (product shot, photo, illustration) in the top band and set the H1 on a solid colour below it.
4. **Proof everywhere, in small doses.** A mixed-width wall of logo + metric + quote tiles right under the hero, then a one-line customer result with stacked logo badges inside every feature panel. Reuse: tie every feature to one concrete result (use placeholders if the prospect has none).
5. **A blueprint frame and a radius scale.** Faint vertical margin lines and hairline section dividers on a white page, plus a strict 48 / 24 / 18 / 12px radius ladder. These quiet details make a playful page look engineered. Reuse as-is with any brand.

## Don't copy
- The clay/3D toy-machine artwork, landscape hero video, ball-pit footer scene and all the 3D objects (funnel, robot, puzzle cube, magnifier, mailbox). These are commissioned brand art.
- The rainbow-arch logo, product names (Claygent, Sequencer etc.) and the "GTM engineering" campaign wording.
- Headline copy ("Build systems to grow revenue", "What do you want to build?", "Turn your growth ideas into reality today"), customer quotes and metrics.
- The exact named palette (their deep green hero, acid lime, "blueberry/pomegranate/slushie" pillar colours) and the Roobert typeface.
