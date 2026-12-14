# pulsor.studio
**Mood:** quiet, editorial, dark, restrained, confident
**Best for:** boutique studios and agencies, solo consultants, dev tools and AI/SaaS startups, technical founders: anyone whose pitch is "taste + craft" and who can let a few sentences and some work samples do the selling

## Layout
- **One very narrow reading column:** 528px wide, centred in a 1440px viewport (x = 456 to 984). Everything (logo, nav, eyebrow, H1, body, buttons, logo list) aligns to the left edge of that column. Leaves about 456px of empty dark space each side, which reads as deliberate luxury.
- No visible grid beyond that column. The only things that leave it are the work carousel (bleeds to both viewport edges) and the footer artwork (full width).
- Vertical rhythm is tight and text-like, not "section blocks": about 24px between paragraphs, about 48px before the button row and before the carousel, about 100px before the client list. No section backgrounds, no dividers. Sections are separated by whitespace only.
- **Nav:** logo at the column's left edge, three text links (About / Works / Contact, 14px/500, white at 73% opacity) right-aligned to the column's right edge. About 24px from the top. It stays fixed on scroll with no background bar.
- **Hero (composed like a letter, not a banner):**
  1. Monospace uppercase eyebrow with live location + local time ("CITY, COUNTRY HH:MM"), 12px, 73% white.
  2. H1 only 28px, two lines, white, semibold, tight tracking. Small on purpose.
  3. Three short body paragraphs (16px, grey #BBB) written as a story: who we are / the problem we keep seeing / how we fix it. Key phrases are set in **white at weight 500** inside the grey text. That is the only emphasis.
  4. An inline cluster of 3 tiny overlapping client app icons (20px, 8px radius) sits *inside a sentence* ("worked alongside companies [icons] from day one to millions").
  5. Two small pill buttons side by side: solid white primary + translucent secondary with an icon.
- **Section sequence:**
  1. Nav (column-aligned, fixed)
  2. Hero: letter-style text block in the 528px column
  3. Work carousel: full-bleed horizontal slider. Centre card is 528px wide (same as column), neighbour cards peek in at both edges, dimmed and blurred. Each card has a small label above it (client icon + "Name - one-line description") and a tilted 3D-perspective screenshot of the site inside. Two small circular prev/next arrows centred below.
  4. Client list: one grey sentence heading ("Trusted by **120+ companies**, including") + a 3-column × 4-row list of client names, each with its tiny coloured app icon. Text, not a logo wall.
  5. Footer artwork: a huge dot-matrix / halftone rendering of the brand mark, very low contrast on the dark background, filling roughly the last 600px. No classic footer links.
- The page is very short (about 1850px). For a fuller page, repeat the same pattern: each new section = short grey sentence-heading in the column + one compact content block, about 100px apart.

## Typography
- **Three families, each with one job:**
  - Display: PP Mori (a neo-grotesk), 600, used only for the H1. Google Fonts substitute: *Inter Tight* 600, *Manrope* 600 or *Geist* 600.
  - Body/UI: Inter, at an unusual **450** weight (variable font) for body, 500 for emphasis, links and buttons.
  - Meta: Geist Mono, 12px, uppercase, only for the location/time eyebrow. Google: *Geist Mono* or *JetBrains Mono*.
- **Scale (deliberately compressed):**
  - H1: 28px / 1.2 (33.6px), letter-spacing -0.02em (-0.56px), Title Case
  - Section "headings": just 16px body text in 73% white (the H2 is a normal sentence)
  - Body: 16px / 1.55 (24.8px), letter-spacing +0.007em (0.112px)
  - Nav / buttons: 14px / 1.55, weight 500
  - Card labels / client names: 16px / 500, letter-spacing 0.01em
  - Eyebrow: 12px mono, uppercase, +0.007em
- The biggest heading is under 2× the body size. Hierarchy comes from colour (white vs grey) and weight (450 vs 500/600), not size.

## Color strategy
- **Near-black monochrome.** Background is a blue-tinted near-black (about #03070B, not pure black). Text runs on a 3-step white ramp: pure white for headings and emphasis, about #BBB / 73% white for body, about 55% grey for tertiary (arrow icons).
- No brand accent colour in the UI at all. The only saturated colour on the page comes from **client app icons and work screenshots**. The work brings the colour, so the portfolio pops against the neutral frame.
- Surfaces are built with white at very low alpha: 6% white for secondary button fills, 4% white for 1px card and arrow borders.
- Primary CTA is inverted (white fill, near-black text). It is the brightest element on the screen.

## Components & details
- **Buttons:** fully rounded pills, small (32px tall, about 14px horizontal padding, 14px/500 text). Primary = solid white with dark text. Secondary = 6% white fill, white text, a 16px leading icon. No shadows, no borders.
- **Cards (work slides):** 12px radius, 1px border in 4% white, image inside, no shadow. Inactive slides get dimmed and blurred so only the centre one is sharp.
- **Screenshots:** shown as tilted 3D-perspective renders (rotated plane, slight blur on the far edge), not flat browser mockups.
- **Carousel arrows:** 36px circles, 1px 4%-white border, transparent fill, grey chevrons.
- **Inline icon chips:** 20px rounded squares (8px radius) overlapping by about 6px, placed inline in running text. They are hoverable and show a tooltip/popover with the client name.
- **Client list items:** 20px icon + 8px gap + name, 16px/500 white. Laid out in 3 equal columns, about 39px row pitch.
- No dividers, no hr lines, no shadows anywhere on static UI. A soft shadow appears only on popovers (0 8px 24px rgba(0,0,0,.16)).
- Logo: small wordmark (about 94×18px) with a simple geometric glyph.

## Signature moves
1. **The 528px column on a 1440 canvas.** Put the whole page in a single narrow, left-aligned reading column with huge empty margins. It reads as a personal letter from the founder, not a marketing page. Only the work breaks out of it, full-bleed.
2. **Tiny headline, story-paragraph hero.** A 28px H1 followed by three short paragraphs in grey with key phrases lifted to white/500. It signals confidence ("we don't need to shout") and makes people actually read.
3. **Let the work supply the colour.** Keep the UI strictly monochrome (dark + white-alpha ramp) so client screenshots and app icons are the only colourful things. Works for any brand with a portfolio, product shots or integrations.
4. **Inline proof inside sentences.** Overlapping 20px icon chips embedded in body copy, and a "Trusted by" section written as a sentence plus a plain text list with tiny icons instead of a grey logo wall.
5. **Live meta eyebrow + texture footer.** A monospace uppercase "CITY, COUNTRY HH:MM" line above the H1 (live clock = "real people are here"), and a giant low-contrast halftone/dot-matrix rendering of the brand mark as the footer instead of a link farm.

## Don't copy
- The Pulsor wordmark and slash glyph, and the specific dot-matrix footer artwork of their logo (make a halftone of *the prospect's own* mark instead).
- Their copy: "World-Class Website That Scale With Your Company", "from day one to millions in ARR", "holding the company back", "the details nobody will notice", "Paris, France".
- Their client names and icons (TrendTrack, RivrHub, Limova, Heysimon, etc.) and their portfolio screenshots.
- PP Mori itself is a paid font. Use a Google substitute.
