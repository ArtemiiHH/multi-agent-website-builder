# Proto (prototypes.fun): direction "Poster shapes"

**Reference brief:** `references/ploy.ai.md`. Use these patterns:
- ultra-condensed caps display at poster size paired with a quiet grotesk;
- stacked rounded colour slabs, one colour per section;
- headlines split around an object;
- white product-UI cards on the slabs;
- colour-coded chips.

Why it fits: Proto is playful, toy-like and colourful. Its five shape colours (pink, cyan, gold, green, purple) map directly onto ploy's one-pastel-per-slab rhythm. The page stays loud and fun while finally having a story, a structure and proof.

**Content sources:**
- `content.json`, `audit.md`, `pages/home.txt`, `early-access.txt`, `early-access-application.txt`, `download.txt`.
- **That is ALL the product information there is.** Proto's site makes only these claims:
  - "The Designer's Coding Agent";
  - like Claude Code or Cursor, but with the design features you wish they'd ship (like Midjourney's rapid ideation);
  - a native macOS app exists;
  - a private pilot with early access;
  - YC plus six named backers.

**Assets:**
- `assets/logo.svg` (the triangle/square/circle mark; set "Proto" next to it in the display or UI font).
- The six backer portraits `assets/backer-*.jpg/png`.
- `assets/hero-settled-2x.png` (their own polygon canvas, usable as brand art, cropped).
- `assets/og-image.jpg`, and `shots/theme-macintosh.png`, `theme-matrix.png`, `theme-p5js.png` (their theme modes, a fun real detail).

## Layout plan (1440; page bg #f4f4f4; slabs 1392 wide, radius 20, 24px gap)
1. **Nav (floating pills).**
   - Left: the logo mark + "Proto".
   - Middle pill: How it works · Backers · Mac app · FAQ.
   - Right: "Log in" (white pill, links to /login) and "Get early access" (ink pill, primary everywhere).
2. **Hero (an inset white card about 1376×720, radius 20).**
   - Their polygon pile sits at the bottom/edges as art (use their `hero-settled-2x.png` crop, or recreate a few wireframe polygons in SVG in their 5 colours).
   - Centred display headline in Anton, uppercase, 144px/0.86, ink: "THE DESIGNER'S / CODING AGENT".
   - Subline (DM Sans 18, max about 520px), their sentence tightened: "Proto is like Claude Code or Cursor, with the design features you wish they'd ship, like Midjourney-style rapid ideation."
   - Pills: "Get early access →" (ink) and "See the demo" (white outline; links to their X demo post).
   - Under the card: a "Backed by Y Combinator" chip.
3. **Backers strip (neutral background).**
   - "BACKED BY Y COMBINATOR AND DESIGN & PRODUCT LEGENDS" (small caps label).
   - Six 72px portraits, each with the name (DM Sans 600) and the title written out (Head of Product Design, Vercel · Design Director, GitHub · VP of Design, Atlassian · CEO, Paper · Product Leader, OpenAI · Design Morpheus, as written for Soleio).
   - This fixes audit item 3. **Label them as backers/investors, never as users or customers.**
4. **Pink slab: what it is.**
   - Headline split around their logo mark (or one big polygon): "A CODING AGENT" top-left, "WITH TASTE" bottom-right. This is new copy distilled from "design features you wish they'd ship"; keep it modest.
   - Right column paragraph: their sentence.
   - Three white cards, colour-chipped:
     - CODE: "A coding agent, like Claude Code or Cursor";
     - DESIGN: "The design features you wish they'd ship";
     - IDEATE: "Rapid ideation, like Midjourney".
   - Each card has an empty product-UI frame: a placeholder block labelled `[Product screenshot: code view]`, `[Product screenshot: design tools]` and `[Product screenshot: ideation grid]`. **Don't invent UI details or features.**
5. **Cyan slab: see it work.**
   - "SEE PROTO / IN ACTION".
   - One large 16:9 placeholder frame labelled `[Demo video: from the X demo post]` with a play button, and a link "Watch the demo on X ↗".
   - This fixes audit item 1 as far as honesty allows: the space exists for their real footage.
6. **Gold slab: it's a Mac app.**
   - "NATIVE ON / YOUR MAC".
   - Their download facts: "Download for macOS", Apple silicon (the .dmg is arm64), v0.1.70 in a small mono chip.
   - A mock macOS window frame (traffic-light dots) holding the placeholder `[App screenshot]`.
   - Include their theme modes as a fun row of 4 small swatches/cards: Light, Dark, Terminal, p5.js, Macintosh. Use their real screenshots from `shots/theme-*.png` cropped as thumbnails. These are real screenshots of the website's theme switcher, so caption them "Our site has five moods. Try the switcher." Don't imply they are app themes.
   - CTA "Get early access" (ink pill). The download needs a pilot login, so don't make "Download" the primary.
7. **Green slab: how early access works.** A 3-step white card split by hairlines, using their real copy:
   - 01 Apply (work email, role).
   - 02 "Proto is currently piloting a limited number of select users."
   - 03 "We'll reach out if we think you might be a fit, or when we open up access."
   - Keep the "How excited are you? Very / Very very / Just email me already" options as a playful chip row. It's their real copy and on-brand.
8. **FAQ (neutral, hairline accordion, all open).** Only answerable questions:
   - "Is it a desktop app?" Yes, a native macOS app for Apple silicon.
   - "Who is it for?" Designers (their H1 and form).
   - "How do I get access?" Their pilot copy.
   - "What does it cost?" `[Pricing: not announced]`.
9. **Final CTA (purple slab #7A30F4 with white text).** "MAKE THINGS / THAT WORK." This is new copy; alternatively reuse "The Designer's Coding Agent".
   - A white card with an email pill input + "Get early access" submit.
   - Micro line: "Private pilot. We'll reach out."
10. **Footer (dark #161616 rounded slab).**
    - The logo mark large.
    - Links: Early access · Download for Mac · Log in · X (@proto_ide).
    - `[Privacy]` and `[Terms]` placeholders (they have none; flag it).
    - "Backed by Y Combinator". "© Proto".

## Type (Figma-available)
- **Display:** Anton Regular, UPPERCASE in the text itself. Sizes: 144 hero / 96 section / 72 slab headers; line-height 0.86.
- **UI/body:** DM Sans (their brand font) 400/500/600/700. Body 16/24; card titles 22/600, -0.03em; buttons 14/600.
- **Mono chips:** DM Mono or Geist Mono, 12px caps.

## Palette
- Page #f4f4f4, cards white, ink #161616.
- Slabs as pastel tints of their shape colours:
  - pink #FFD6E8 (from #FF1378);
  - cyan #CFF4FA (from #10C4E2);
  - gold #FFEDB8 (from #FCC028);
  - green #CFF7E2 (from #0CD676);
  - purple #7A30F4 as the one saturated final slab.
- CTAs are ink or white only.
- Accent colours appear as chips and dots (CODE = cyan, DESIGN = pink, IDEATE = gold).

## Fixes audit items
1 (product space with honest placeholders and a demo link), 2 (what it is), 3 (backers legible), 4 (a full scroll story), 5 (one strong ink CTA repeated; reassurance copy), 6 (Mac app and login surfaced), 7 (nav, logo, footer), 8 (one consistent positioning: "The Designer's Coding Agent").

## Hard rules
- No invented features, metrics, users, testimonials or pricing.
- Backers are investors/supporters, never customers.
- Placeholders are clearly bracketed and visually labelled.
- No phone numbers or personal handles beyond @proto_ide and the backers' names and titles already shown.
