# ploy.ai
**Mood:** loud, playful, confident, tactile, editorial
**Best for:** AI/SaaS startups, marketing and growth tools, creative-tech products, any challenger brand that wants to look bold and fun without seeming unserious

## Layout
- Page background is an off-white neutral (#f4f4f4-ish). Content container is **1152px** max (text and cards sit on a 144px side inset at 1440). Colored "slab" sections are nearly full-bleed at **1392px** wide (24px gutter to the viewport edge) with **~20px radius**, and the next slab starts only ~24px below. The page reads as a stack of rounded colored panels on a grey table.
- Vertical rhythm is generous: ~160–240px between major blocks and ~80px top padding inside slabs. The giant headlines get plenty of empty space around them.
- Nav: logo + 5 text links on the left (16–18px Geist 600, 78% ink), and three pill buttons on the right (Log in = white pill, Get Demo = white pill with hairline border, Start Free = solid ink pill). It's fixed. Once you scroll, the left link group sits in its own white floating pill and the right buttons float separately, so you get two islands instead of a bar.
- **Hero:** an inset media card (1376px wide, 16–20px radius, ~680px tall) with a full-bleed moody video/photo. Centered on it is a 3-line all-caps condensed display headline at 144px/0.86 in white, then a 2-line 16px subline (~384px max-width), two pill CTAs (solid white + white-outline ghost), and a small "Watch trailer" text link with a play glyph. A logo marquee sits below the card ("Trusted by …" in 14px muted semibold), and a small announcement toast sits bottom-left.
- **Section sequence:**
  1. Hero: inset full-bleed video card, centered display headline + 2 CTAs
  2. Logo marquee on the neutral background
  3. Problem statement: centered 144px display headline with a 3D object behind it (part of the word is "ghosted" in light grey to show it stopped), a one-line subline, then one white card split into 3 columns by vertical hairlines (icon tile, h3, body). Ends with a small centered line and an underlined link
  4. Pink slab: 72px headline top-left with an inline 3D object replacing a word, a paragraph offset to the right column, then 3 white "live dashboard" cards (product sub-brand chip, huge numeral, sparkline, stats row, status line)
  5. Yellow slab: "AN EMPLOYEE / THAT NEVER SLEEPS" split headline (first line top-left, second line bottom-right) around a huge 3D object, with a stack of notification cards (timestamp, colored tag pill, bold title, muted line) floating over it
  6. Blue slab: 72px headline + right-column paragraph + prev/next circle arrows, then a horizontally scrolling carousel of tall template cards (tinted top half with title, white bottom half with author avatar + description)
  7. Neutral: "ONE / PLATFORM / THREE / ENGINES" words scattered diagonally around a cluster of 3D objects, then one white card split into 3 product columns (logo + colored chip, bold tagline, bullet list with colored dots)
  8. Green slab: 96px headline + paragraph, then a 3×2 grid of white step cards, with the 6th cell an inverted dark card holding a customer story link
  9. "Who's it for": left has a dark pill eyebrow + 56px Geist sentence headline. Right has stacked audience rows (ENTERPRISE / AGENCIES / STARTUPS in condensed display) with dot "corner markers". The active row is filled light-blue and expanded with bullets + CTAs
  10. Final CTA: centered 144px display headline, one-line subline, a white card with an email input pill and inline submit button, micro-reassurance line, secondary pill
  11. Footer: dark (#212121) rounded slab opening with a giant 3D logotype, then tagline + contact, an "Ask AI about us" row of outlined pills, 5-column link list, and a legal row

## Typography
- **Display:** FK Screamer (paid, ultra-condensed grotesk, bold, uppercase). **Google substitute: Anton** (closest). Alternatives: Bebas Neue or Big Shoulders Display 800. Sizes: 144px for hero, problem and final CTA; 96px for section headers; 72px for slab headers. Line-height **0.86** (123.84/144), letter-spacing normal, always UPPERCASE, ink #212121 (or white on the hero media).
- **UI/body:** **Geist** (on Google Fonts). Body 16/24, -0.02em (-0.32px), weight 400. Card titles 20.8–22px, weight 600, line-height ~1.08–1.33, letter-spacing **-0.04em**. Sentence-case section headline ("For teams that ship…") ~56px, 600, tight -0.04em. Footer heading 36px 600, -1.44px. Buttons 14px 600, -0.01em. Nav 16–18px 600.
- The pairing does the work: a shouting condensed caps display against a calm, tightly-tracked grotesk at small sizes. There are no mid-size display headlines. It is either huge caps or modest Geist.
- Muted text is ink at 68–78% alpha, not a separate grey.

## Color strategy
- Base is near-monochrome: off-white page, white cards, one warm near-black ink (#212121) for text, primary buttons and the footer.
- **Each big section gets its own saturated pastel slab** (pink, lemon yellow, sky blue, lime green). There is one color per section and they never mix inside a slab. Cards inside slabs stay white (or a lighter tint of the slab color).
- The same 3–4 accent colors return as tiny functional cues: sub-brand chips (dark pill with colored text), bullet dots, sparkline strokes, notification tags. This ties each product line to one color.
- CTAs are always ink or white, never the accent colors.

## Components & details
- **Buttons:** full pills (radius 9999). Height 46–48px, padding 0 24px, Geist 14/600. Primary is ink fill + white text. Secondary is a white fill with a 1px 15%-ink border. On dark media they flip to solid white + white-outline ghost.
- **Cards:** white, radius **4–8px** (much tighter than the 20px slabs, a deliberate contrast), no border. Shadows are faint or absent (`0 2px 8px rgba(33,33,33,.08)`, `0 8px 28px -12px rgba(20,20,20,.1)`). Multi-column cards are one white panel split by 1px vertical hairlines, not separate boxes.
- **Corner dot markers:** small 6px dots in each corner of some panels (audience rows, signup card). It looks like a "frame/selection handles" detail.
- **Chips/tags:** dark pill with accent-colored text for sub-brands. Tinted pill with dark text for notification tags. Dark pill eyebrow ("Who's it for?").
- **Icon tiles:** 36px dark rounded squares with tiny dotted pixel-pattern glyphs in accent colors.
- **Data viz as decoration:** big numerals (~64px), thin pastel sparklines with soft gradient fill, mini stat rows (label 12px muted, value bold).
- **Inputs:** pill email field with the submit pill inset at the right.
- **Floating "Ask" chat button:** black pill with a subtle iridescent glow ring.
- **Imagery:** glossy, translucent, inflated 3D "balloon" shapes in the accent pastels. They overlap headlines, sit inline inside headline text, and form the footer logotype.

## Signature moves
1. **One ultra-condensed caps display at extreme size (96–144px, line-height ~0.86) paired with a quiet tight grotesk.** Nothing in between. This makes even simple statements feel like posters.
2. **Stacked rounded color slabs.** Each section is a full-bleed (24px-inset) rounded panel in its own single pastel on a neutral page, so scrolling feels like flipping through colored cards. Use 3–4 brand-derived tints.
3. **Typographic composition around an object.** Headlines are split and placed at opposite corners (top-left line / bottom-right line, or words scattered diagonally), with a hero object or product visual filling the gap. An inline image can also replace a word mid-headline.
4. **Product-UI cards as proof.** Instead of feature icons, show miniature "live" interface cards (big numbers, sparklines, timestamped notification cards, status lines) in white on top of the colored slabs.
5. **Color-coded sub-brands.** Each product or tier gets one accent, repeated in its chip, bullet dots and chart strokes. That makes a complex offering easy to scan.

## Don't copy
- The inflated/translucent 3D balloon shapes and the balloon "ploy" footer logotype, the ploy wordmark, the "Ask Ploy" widget styling.
- Their copy: "Your website should be working harder than you are", "You slept 8 hours. Ploy didn't.", "An employee that never sleeps", "Stop maintaining your website", "slurp", "high-horsepower teams", PloyBooks naming.
- Their customer logos, the Sengo story, funding announcement, and the dashboard numbers.
- FK Screamer itself (paid). Use Anton/Bebas Neue.
