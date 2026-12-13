# chargeflow.io
**Mood:** bold, technical, high-energy, confident, cinematic
**Best for:** B2B SaaS and fintech (payments, fraud, security, data/AI infra), dev tools, any product with a dashboard to show off and hard numbers to brag about; brands that want to look like the category leader rather than "friendly"

## Layout
- **Container:** 1164px content width (`max-w-content`), centred in 1440px (about 138px side gutters). A "wide" container of 1228px is used for bento grids and some feature blocks. Some split sections sit on a slightly wider ~1228px line (x = 106).
- **Grid:** mostly 2-column (H2 left / paragraph right; bento 2-col) and 4-column (feature rows). No visible 12-col grid. Everything is either fully centred or flush-left to the container.
- **Section padding:** 80px top/bottom as the base (`py-section`), 112–168px for sections that open a new "chapter" (the first white section, security, awards). Big sections are long (2000–2900px) because each holds several sub-blocks, roughly 120–160px apart.
- **Dark / light / dark sandwich:** black page (#000) → a long run of white sections in the middle (Alerts, Insights, Integrations) → back to black for security, proof, awards, final CTA and footer. The colour switch is a hard cut, no gradient.
- **Top bar:** a thin marquee ticker (about 34px tall) with an uppercase promo message repeating, separated by small lightning icons, in the accent colour.
- **Nav (about 64px tall):** logo hard-left (x ≈ 20), a centred **pill-shaped nav group** (dark fill, 1px hairline border, full radius) containing 6 uppercase 13px links, and on the right a ghost "SIGN IN ↗" text link + a small solid blue pill CTA "SCHEDULE A DEMO ↗". Nav uses the full viewport width, not the container.
- **Hero (about 870px, padding ~208px top / ~248px bottom), fully centred:**
  1. H1, 104px, uppercase, bold, three lines, line-height 0.8 so the lines almost touch ("THE AI / CHARGEBACK / PLATFORM."), ending with a full stop.
  2. Subhead 26px, white, regular weight in the display font, two lines, max ~470px wide.
  3. Two pill buttons side by side (8px gap): solid electric-blue primary + translucent white (15% white) secondary, both uppercase with a ↗ arrow.
  4. Background: large overlapping concentric **dotted circles** (thin grey dashed strokes) with small **blue diamond "nodes"** sitting on them, like a network map. No photo, no product shot in the hero.
  5. A floating review badge (rotating circular text around a badge) bottom-right, fixed.
- **Section sequence:**
  1. Promo marquee ticker (full-bleed strip)
  2. Nav (logo / centred pill nav group / sign-in + CTA)
  3. Hero: centred giant uppercase H1 + subhead + 2 pills over a dotted-circle network illustration
  4. Social proof: small review pill (stacked platform icons + 5 stars + "600+ reviews"), a one-sentence heading in grey with key words in white, then a **7×3 logo grid** with hairline dividers and tiny diamond markers at the grid intersections; some cells deliberately empty
  5. Platform intro: split H2 left / two-tone paragraph right, then a horizontal "product map": 4 pill labels on a dotted line with the logo in a glowing blue circle in the middle, framed by dotted diamond lattice
  6. Product chapter 1 (dark): centred eyebrow pill → H2 whose first line is struck through with a hand-drawn blue line ("~~OLD PROBLEM.~~ / NO LONGER YOUR PROBLEM.") → centred paragraph → large light-mode product dashboard screenshot inside a dotted "circuit" frame with short blue accent strokes on the frame edges
  7. 4-column value row: accent-coloured line icon, uppercase 28px title, grey body, then a **huge accent-coloured uppercase punchline** under each ("NO HIDDEN COSTS."). Columns separated by faint dotted verticals
  8. Bento grid (2 cols): short horizontal "list cards" (icon + title left, small grey text right) stacked with tall visual cards (giant gradient numeral, a radial logo animation)
  9. Product chapter 2: centred eyebrow + H2 + sub over an orbit/planet line illustration; then split H2/paragraph; then a **sticky accordion list** on the left (active item white, inactive items at ~30% opacity, dotted divider lines with a diamond end-cap) with the visual on the right; then a 3+1 bento of feature cards with mini UI mockups; left-aligned CTA
  10. Global scale: left eyebrow + 2-line H2, a vertical stack of 4 huge stat numbers with grey labels on the left, a wireframe globe on the right
  11. **Switch to white.** Product chapter 3: dotted bracket frame with a vertical connector line and a dot dropping into it from the section above; centred eyebrow, H2, sub; interactive chart with a toggle chip
  12. 4-column feature row (blue line icons, title, grey text), dotted dividers; then 2-col features each with a large illustrative visual (radar diagram, list of transaction rows with black "Prevented" tags), soft blue radial glow behind visuals; centred pair of pills (primary + grey secondary "Learn more about …")
  13. Product chapter 4 (white): same header pattern, a wireframe ellipse illustration with a tooltip card, then a 2×2 grid divided by a dotted cross with mini UI visuals, twin CTA
  14. Integrations (white): centred H2, tiny outlined pill tag ("Supporting 100+ integrations"), sub, then 3 rows of **name chips** (light grey rounded rectangles, name left, logo right) scrolling horizontally with faded edges; centred CTA
  15. **Back to black.** Security: eyebrow left, split H2/paragraph, accordion list left + certification badges in a dotted diamond diagram on the right, CTA
  16. Customer spotlight: centred eyebrow + H2 + sub, one big case-study card (photo left 2/3, three big stats stacked right with dotted dividers), a row of customer logo tabs under it (active one in a dark pill), CTA
  17. Awards: 4-line uppercase H2 on the left + review pill, a horizontally scrolling row of award shields on the right, bleeding off the edge
  18. Final CTA: centred 2-line H2 over radiating dotted lines, three big stats in the primary blue with grey labels, one pill CTA
  19. Footer: left column (logo, "Signup with a platform" pill buttons, social icons, compliance badges, award badges); 3 link columns on the right; below it a full-width decorative pattern of overlapping thin arcs filling ~500px

## Typography
- **Two families:**
  - Display: **Degular Display** (paid, a narrow-ish geometric/neo-grotesk with tight apertures), 700 for headings, 500 for card titles and the sentence-headings, 400 for the hero subhead. Google substitutes: **Archivo** 700–800 (closest density in uppercase), **Inter Tight** 700/800, or **Schibsted Grotesk** 700. Apply -0.02em to -0.03em tracking with the substitute to recover the packed look.
  - Body/UI: **Helvetica Now** (paid). Google substitutes: **Inter** 400/500, or **Instrument Sans**.
- **Scale (desktop):**
  - H1: 104px / 0.8 line-height (83px), 700, uppercase
  - H2 (section): 57.6px / 0.9 (52px), 700, uppercase; feature-wall H2 ("THE WORLD'S BEST…") about 64px over 4 lines
  - H3 (uppercase variant, in accordions and 4-col rows): 28px / 0.9, 700, uppercase
  - H3 (card titles): 22px / 1.0, 500, sentence case, +0.02em
  - Sentence-heading (social proof line): 28px / 0.9, 500
  - Hero subhead: 26px / 1.0, 400 (display font)
  - Body: 16px, line-height 1.3 in centred intros, 1.6 in narrow columns
  - Eyebrow pill / nav / buttons: 13–16px, 500, uppercase
  - Stats: 48–64px, 700, display font, tight
- **Casing:** all headings in uppercase, nearly always ending in a full stop ("SECURE BY DESIGN."). Card titles are sentence case for contrast. Buttons, nav and eyebrows are uppercase.
- **Two-tone paragraphs:** body text is grey (cool grey ~#9AA3B5 on black) with key phrases switched to white. Same weight, only the colour changes.

## Color strategy
- **Pure black base (#000) with one long white interlude** in the middle of the page. The switch is the main pacing device.
- **Two accents, each with a strict job:**
  - Electric/ultramarine blue = action and "system" (every CTA, diagram nodes, the struck-through line, accent strokes on frames, big final stats).
  - Acid lime/chartreuse = "the promise" (icons and huge punchlines in the value row, highlight headings inside bento cards, promo ticker). Used only on dark backgrounds.
  - A third warm colour (orange) appears only inside illustrations as a "warning" data colour.
- Text greys are cool (slightly blue) rather than neutral.
- Cards on dark are near-black (#111–#141414) with a 1px slightly lighter border; on white the page uses very light grey chips and soft blue radial glows behind visuals.

## Components & details
- **Buttons:** fully rounded pills (radius 1000px), compact: 6px × 16px padding, 16px uppercase 500 text, trailing ↗ arrow icon. Primary = solid electric blue with off-white text. Secondary on dark = 15% white translucent fill; on white = light grey fill with black text. Nav CTA is a smaller 4px × 12px, 14px version.
- **Eyebrow pills:** small dark pill (on white: light grey) with a thin line icon + uppercase label, about 32px tall, centred above H2 or flush-left above split headings.
- **Cards:** radius about 16px, near-black fill, 1px hairline border, inner padding ~20px. Visual sits on top, title (22px) + grey text at bottom. List cards are short (~75px) horizontal rows.
- **Dotted lines everywhere:** dashed/dotted 1px hairlines for dividers, grid lines, column separators, section "circuit" frames and connector lines. Line ends often get a tiny diamond or dot. This is the main decorative vocabulary.
- **Diamond nodes:** small rotated squares (8–12px) in the blue accent placed on lines and circles, like data points on a network.
- **Line illustrations:** abstract wireframes (concentric circles, orbits, globe, ellipses, radiating lines) in thin grey strokes. Never filled shapes, never 3D renders.
- **Product UI as content:** real dashboard screenshots and mini UI fragments (transaction rows with status tags, gauge, input box, tooltip cards) instead of photos.
- **Icons:** thin-stroke line icons, two-tone (accent + dimmed accent), roughly 64–80px in feature rows, 20px in list cards and pills.
- **Marquees:** promo ticker, integration chips, award shields, all with faded edges.
- **Shadows:** almost none on dark; on white, soft large blur shadows under floating UI cards plus a blurred blue radial glow behind them.
- **Image treatment:** only one photo on the whole page (inside the case-study card, rounded 12px). Everything else is UI or line art.

## Signature moves
1. **Giant uppercase headlines with crushed line-height (0.8–0.9) and a full stop.** Every section H2 reads like a slogan ("SECURE BY DESIGN."). Easy to reuse: pick a dense grotesk, set it uppercase at 56–104px, line-height 0.85, finish with a period.
2. **A dotted-line "circuit" system that connects the whole page.** Dashed hairlines for dividers, frames around product shots, vertical connector lines dropping into the next section, with small accent diamonds at ends and intersections. Gives a technical, engineered feel with no illustrations needed.
3. **Dark → white → dark pacing.** Open and close on black for drama, put the detailed product explanation on white in the middle. Same components, re-coloured, so the page feels like one system.
4. **Two accents with separate jobs:** one saturated colour for every action and diagram node, a second neon colour only for the big promises/punchlines. Each value claim gets a huge neon one-liner under its sober explanation.
5. **Two-tone grey/white copy** in paragraphs and sentence-headings: the reader can skim only the white words and still get the message.

## Don't copy
- The Chargeflow logo, wordmark and its glowing-logo orbit/planet visual.
- Their exact headline lines and puns ("THE AI CHARGEBACK PLATFORM.", "CHARGEBACKS. NO LONGER YOUR PROBLEM.", "A CRYSTAL BALL FOR YOUR CHARGEBACKS.", "NO FINE PRINT.", "PAY ONLY IF WE WIN.", "JOIN THE CHARGEBACK REVOLUTION.").
- Their specific statistics, customer logos, case study (TruHeight), G2/award badges and certification badges.
- The holiday promo pop-up art (coin, "HOLIDAY SEASON" stickers) and the ticker copy.
- Their dashboard screenshots and the specific transaction-row / gauge mockups. Build the prospect's own product UI instead.
- The exact electric-blue + acid-lime pairing as a brand identity; reuse the *two-accent strategy* with the prospect's colours.
