# obviously.ai
**Mood:** friendly, playful-technical, clean, approachable, optimistic
**Best for:** no-code / self-serve SaaS, data and AI tools, developer-adjacent products sold to non-technical buyers, analytics and automation startups that want to feel easy rather than enterprise-heavy

## Layout
- Container: 1110px content width, centered (about 165px side gutters at 1440). Nav runs wider (40px gutters) than the content column.
- Grid: 12-col feel expressed as 1-col (full-width card), 2-col (two 540px cards, 30px gap) and 3-col (350px cards, 30px gap). Gaps are always 30px.
- Section rhythm: 102px top / 102–130px bottom padding on every section. Section backgrounds alternate white, pale blue-grey tint (#F3F5FC-type), white, dark plum, white, light grey footer. Each band change marks a new chapter.
- Hero: centred, single column, all on white.
  1. Line-art product illustration above the headline (about 200px tall, about 700px wide): a stylised UI mock (grid/table, status pill "Ready!", checkbox) drawn in thin grey strokes with pale blue fills, plus a few floating tilted squares and a circle.
  2. H1 on two lines, 64px, centred, max about 790px wide.
  3. 20px subline on two lines, max about 550px.
  4. Two buttons side by side: solid blue primary + white secondary with hairline border, same size (about 52px tall).
  5. Directly below, still in hero flow: a large tinted card (1110px, pale blue-grey bg, 10px radius, 40px padding) split 50/50, a video frame on the left (outlined, with small floating coloured squares and a tick-mark "waveform" below), and on the right an avatar, "Watch X build..." H2 at 40px, and a short paragraph.
- Section sequence:
  1. Announcement bar: full-width solid colour strip, small dark tag chip + one line + link.
  2. Nav: logo left, 6 text links centred (two with chevron dropdowns), ghost "Sign in" + solid "Get started" right.
  3. Hero: centred illustration, headline, sub, 2 CTAs (see above).
  4. Demo video card: 2-col inside one tinted card.
  5. "What's possible?": centred H2 + sub, then a 3-col row of **saturated colour cards** (blue / green / purple), each with a white icon, white H3, white text, a "Learn more" button and an illustration pinned to the bottom. Cards animate in on scroll.
  6. "Product features" on a tinted band: centred H2, then one full-width white card (text left with colour tag, H2, paragraph, CTA; illustration panel right), then a 2x2 grid of white cards (illustration panel on top, colour tag, H3, paragraph).
  7. Interactive ROI calculator: 2-col header (H2 left, 20px intro paragraph right), then a 3-col row: two slider inputs (big number chip + unit label, slider, min/max labels, check-marked benefits) and a solid purple result card ("4 Months" vs "1 Minute", the second number in yellow).
  8. Testimonials on a dark plum band: centred white H2, 3-col masonry of white quote cards (quote, small round avatar, name, company in muted text).
  9. "In the news": same dark band, separated by a 1px hairline, small centred heading, 5 press logos in one row, monochrome light grey.
  10. Final CTA: blue banner card inside the container (10px radius), headline + paragraph left, ghost-on-blue + white buttons right, thin-line circuit decoration bleeding off the edges.
  11. Footer on light grey: logo + one-line tagline + copyright + social icons + compliance badges left; 3 link columns (Product / Resources / Company) right.

## Typography
- One family for everything: **Epilogue** (Google Font), a geometric grotesk with slightly quirky letterforms. Medium (500) for all headings, 400 for body, 600–700 for buttons.
- Scale (px / line-height / letter-spacing):
  - H1 64 / 1.04 / -2.56px (-0.04em)
  - H2 48 / 1.0 / -1.92px (-0.04em); smaller H2 variant 40 / 1.0 / -1.6px
  - H3 big 32 / 1.03 / -1.28px; H3 24 / 1.17 / -0.96px
  - Lead paragraph 20 / 1.35; body 16 / 1.5; small 14 / 1.4
  - Tags 14 regular; buttons 16 bold
- The rule: **every heading tracked at -0.04em with line-height of about 1.0**, so headlines look dense and confident. Body stays at normal tracking and is loose (1.5).
- Sentence case throughout, never all caps. Headlines end with a full stop ("...ever.", "...not months.").
- Body text colour is a warm plum-grey rather than pure grey; headings are near-black.

## Color strategy
- White base, with one **primary action blue** used on every solid button and the final CTA banner.
- A **four-colour secondary set** (blue, green, purple, yellow), all saturated and similar in brightness, used only to *categorise*: tag chips, illustration backgrounds, the 3 "possibility" cards. Each feature gets its own colour, so the page feels colourful while each block stays single-colour.
- Neutrals carry the structure: pale cool tint for alternate bands and for the demo card, one **dark, warm, desaturated band** (plum-charcoal, not black) for social proof, light grey footer.
- Text colour is tinted toward the dark band's hue, which ties the neutrals together.
- Yellow is used as a highlight on dark/coloured fills (the result number) and as a tag/illustration fill, never for text on white.

## Components & details
- Buttons: 10px radius, generous padding (15px 36–45px), 16px bold. Primary is a solid colour; secondary is white with a 1px light border and dark text. The nav buttons are smaller (4px radius, 8px 12px). On coloured cards the button takes the card's own colour, a shade deeper, with white text.
- Tag chips: small rectangles, 4px radius, 5px 8px padding, 14px regular, solid fill in the category colour (dark text on yellow, white text on the others). Placed above the heading in every feature card.
- Cards: white on a tinted band, 10px radius, 40px padding, **no shadow and no border**. The card separates from the band only by colour.
- Illustration panels inside cards: full card width minus padding, about 205px tall, 10px radius, filled with a category colour plus a faint grid-paper texture in one corner, thin black line-art (circuits, dashed paths, nodes, sparkles) and a white UI "chip" floating in the middle (a fake modal, code snippet, metrics table).
- Testimonial cards: white on dark, 10px radius, 24px padding, quote at 16/1.5, 40px round photo avatar, name 14 medium, company 12 muted. Uneven heights in masonry columns.
- Calculator: number displayed in a pale-tint square chip (about 64px, 8px radius) at 48px bold, unit label beside it, green round slider handles, green check-box bullets.
- Dividers: a single 1px low-contrast hairline between two blocks on the same dark band.
- Icons: simple line or filled glyphs in white or the category colour; the social icons are monochrome.
- Logos strip: monochrome, light grey on dark, evenly spaced across the container.

## Signature moves
1. **Colour-coded feature system.** Give 4 product capabilities one saturated colour each and repeat that colour on the tag chip, the illustration panel and the matching CTA. The page gets rich colour while each card stays clean.
2. **Flat white cards on a tinted band.** No shadows or borders: white 10px-radius cards on a pale cool-grey section background, with 30px gutters. It looks tidy and modern with very little effort, and it works for any brand that has one light tint.
3. **Line-art illustrations of the product UI.** Instead of screenshots, show a simplified UI element (one modal, one table, one code line) as a white chip on a coloured panel, surrounded by thin black circuit lines, dots and a grid-paper corner. It explains the feature and stays on-brand.
4. **Tight, medium-weight display type.** Medium (not bold) geometric sans at -0.04em tracking and about 1.0 line-height for all headings, with full stops at the end. It reads confident and friendly at the same time.
5. **Interactive proof block with a contrasting result card.** A "how much would you save" calculator: inputs on the left, a solid-colour result card on the right that contrasts "before" with "after" in big type and the highlight colour. It turns a benefit claim into something the visitor can try.
6. **One dark warm band for social proof.** Testimonials and press logos sit together on a single deep, desaturated band in the middle of an otherwise light page, which gives the page a clear "trust" section.

## Don't copy
- Their logo (the "obvi-o-usly.ai" mark with the multicolour pie in the "o") and the name.
- Their specific illustrations: the hero machine/grid line-art, the cartoon avatar faces, the Zapier-style asterisk scene, the "Launch Model" / "Prediction Quality" UI chips, the "import obviouslyai" code snippet.
- Copy and phrasings: "The fastest, most precise no-code AI tool ever.", "Turn AI into ROI", "Watch Chris build an AI model", "What's possible?", "4 Months / 1 Minute", "People are loving Obviously AI", "Not just software, an entire data science team."
- Their testimonials, customer names, press logos and compliance badges, and the archived/"now Zams" banner.
- The exact brand palette combination (that specific blue + green + purple + yellow + plum); use the same *strategy* with the prospect's colours.
