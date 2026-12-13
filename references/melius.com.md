# melius.com
**Mood:** editorial, tactile, studio-grade, confident, warm-technical
**Best for:** creative tools and AI products, agencies and production studios, design/media SaaS, any product whose output is visual and should be shown working

## Layout
- Full-bleed sections with an inner content width of about 1200-1280px (pricing grid 120px side gutters at 1440; FAQ narrowed to about 896px, x 272-1168). Floating "card" sections inset 44px from the viewport edge (logo wall) or 80px (footer panel), so bands read as objects sitting on a surface rather than stripes.
- Background is a **dot-grid canvas** everywhere (light grey #e2e2e2 with fine darker dots in light sections, near-black #1a1616 with faint dots in dark sections). It hints at a design-tool canvas and links all sections visually.
- Section padding is generous and uneven on purpose: hero about 900px tall with the content in the middle; 120-160px between major sections; dark sections run long.
- Sticky header stack: a dark nav bar (56px, inset 16px from the sides with a rounded bottom) plus a pastel-yellow announcement strip under it (40px, centered text, a small black "Learn more" pill and a cream "Try X" pill).
- **Hero:** centered. One-line serif H1 (56px), a two-line sans subline (16px), then two buttons side by side (solid orange primary 48px tall plus a white secondary with icon and chevron). Behind and around the text sits a loose **constellation of about 15 tilted, semi-transparent media thumbnails** with tiny mono labels ("UGC ad", "Product video", "B-roll"). The thumbnails are faded so the type stays readable. No left/right split.
- **Section sequence:**
  1. Nav + announcement strip (sticky)
  2. Centered hero over the floating media collage (dot-grid light canvas)
  3. "Trusted by" panel: white rounded card (r~24) with a centered serif H2. Left: dark case-study carousel card (image top, serif headline, underline "Read case study" link, pill pagination dots). Right: 4x3 logo grid separated only by horizontal hairlines.
  4. Sticky product demo: full-bleed vibrant gradient (orange to lilac to electric blue). Left half shows a hero product photo with a floating dark "prompt bar" (category tabs plus a typing prompt). Right half has a stack of dark node-canvas panels (r~12) that scroll past: labelled image nodes joined by thin orange bezier wires. The left side stays pinned while the use-case tabs change (Advertising / E-commerce / Filmmaking / Fashion / Branding).
  5. Audience/solutions: light dot canvas. A center "stacked deck" card (stepped top edge like a pile of cards, serif H3 36px + short paragraph, a small vertical "BRAND" label) is surrounded by small white cards scattered around it, each with a yellow highlighter tag ("Concept Boards", "Spec Ads"). A segmented tab bar at the bottom switches audience (orange active pill).
  6. Pricing (dark): centered serif "Our Pricing" (56px). An Individual/Team pill switch on the left and a Monthly/Annual toggle on the right. 3 light cards (r~12) on the dark ground. The featured card gets an orange outline + orange outer glow. Large price numerals (about 64px) with the old price struck through, small grey/yellow tag chips, a grey credits box, a "Features" chip + check list, and a full-width orange CTA. The top tier's CTA uses a dark-to-lilac gradient.
  7. FAQ (dark): left-aligned serif H2 at the start of a narrow column. Accordion rows 61px tall with 1px hairlines and a "+" icon on the right.
  8. Footer: giant faded brand wordmark (about 200px, grey on black) cut off by a raised charcoal panel (r~12) that overlaps it. The panel holds a serif "Don't miss out" + email input with arrow, social icons, 4 uppercase-headed link columns, and a bottom bar with a status dot, copyright and legal links.

## Typography
- **Display:** Reckless (Displaay, paid). A high-contrast contemporary serif, **always weight 400**, never bold. Google substitute: **Newsreader** (opsz 72, 400) or **Fraunces** (opsz 144, SOFT 0, WONK 0, 400). Instrument Serif works for a sharper feel.
- **UI/body:** Ease Standard (Displaay, paid). A slightly quirky grotesk. Google substitute: **Instrument Sans** or **Hanken Grotesk** 400/500.
- **Labels/meta:** Geist Mono (Google) for node labels, model names and tiny canvas captions (10-11px).
- Scale: H1 56/56 (line-height 1.0), letter-spacing -0.02em (-1.12px). Section H2 56/56 -0.02em. Card H3 36/36. Small panel H2/case-study headline 27px/1.0. Body 16/24. UI text 12.8-13.6px with -0.03em tracking. Price numerals about 64px in the sans, tight.
- Casing: sentence case for headings. UPPERCASE only for the footer column heads. The serif is reserved for headings; every control, list and paragraph uses the sans.

## Color strategy
- A neutral base that switches between **light grey canvas and warm near-black canvas** (never pure white or pure black backgrounds; white is kept for cards).
- **One hot accent** (a saturated red-orange) carries every primary CTA, active tab, selected segment, node tag and connector wire. Nothing else is that color.
- **One soft secondary**: a pale butter-yellow used like a highlighter for the announcement strip, the "Sign In" button, tag chips and "Save 15%" badges. Never used for large areas besides the strip.
- Full-spectrum color appears **only inside one showcase band** (the gradient behind the product demo) and inside imagery. The rest of the UI stays monochrome, so the product output provides the color.

## Components & details
- Buttons: radius 6px (small and square-ish, not pills). Nav buttons are 40px tall at 12.8px text; hero buttons are 48px at 16px with 24px horizontal padding. Primary is solid orange with white text. Secondary is off-white with dark text and a leading icon. No shadows on buttons.
- Segmented controls: a white/dark rounded container with 8px inner padding, and the active item is an orange (or white on dark) rounded rectangle.
- Cards: radius 12px (pricing, canvas panels) to 24px (big light panels). No borders on light-on-dark cards. Dark-on-light cards are solid. Shadows are rare; emphasis comes from a colored glow (featured pricing card) instead of drop shadows.
- Hairline dividers (1px, low-contrast) for logo grids, FAQ rows and the footer bar. No icons in boxes.
- Chips: tiny 10-11px labels on grey or yellow rectangles ("Features", "Per month", "Save 15%").
- Imagery: real output images shown *inside UI frames* (node cards with a label row + model name, a colored "Image"/"Video" tag and a connector dot) instead of as loose photos. The hero collage uses reduced opacity, slight rotation and depth blur.
- Icons: thin 1.5px line icons (chevrons, plus, arrow), monochrome.

## Signature moves
1. **The page is a canvas.** A fine dot-grid background on every section (light and dark variants) plus inset rounded panels that sit on it. This makes the site feel like the product workspace. Works for any tool brand: swap the dots for a graph-paper or ruled-line texture to suit the domain.
2. **Serif 400 headlines + grotesk UI.** Large, light-weight, tightly set serif headings (line-height 1.0, -2% tracking) against small, crisp sans controls. You get an editorial look on a software page without using bold weights anywhere.
3. **One hot accent + one highlighter.** A single saturated action color for everything clickable and a pale yellow "marker" for tags and announcements. The neutral base never changes, and full color appears only in a single showcase band.
4. **Show the product's output inside the product's UI.** Demo images sit inside labelled frames, joined by thin accent-colored wires, with a pinned prompt/input on the left while examples scroll on the right. You can rebuild this for any brand by framing its real screenshots/outputs with small mono labels and one accent connector.
5. **Oversized faded wordmark behind the footer**, partly hidden by a raised footer panel. It gives a confident sign-off at very little cost.

## Don't copy
- The Melius name, logo mark (the bow-tie/ribbon glyph) and the giant footer wordmark artwork.
- The "MEL" energy-drink product photography, all demo images (fashion croquis, mascara, storyboard sketches) and the hero media collage.
- Copy such as "Create any image you imagine", "AI agents for creative work", "Don't miss out", "Ditto" product naming and the case-study texts.
- Customer logos and case studies (Happi Foodi, View Source, Slash, ClassPass, etc.).
- The exact orange #f04e23 + butter-yellow #fff78b pairing and the orange-to-blue showcase gradient. Keep the *strategy* (one hot accent + one highlighter + one vivid band) but use the prospect's own colors.
