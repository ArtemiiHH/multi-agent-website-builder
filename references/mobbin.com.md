# mobbin.com
**Mood:** calm, editorial, monochrome, confident, product-forward
**Best for:** SaaS tools, design/dev products, libraries and marketplaces, AI products, any company whose product UI or catalogue is the main proof

Shots: `shots/mobbin.com.png` (full page, cookie banner over the product frame), `shots/mobbin.com-hero.png` (clean hero). In the full shot, several panels are blank (category cards, MCP demo, story images, footer) because they fade in on scroll or sit behind a sticky footer. They are described below from the DOM.

## Layout
- **Container:** 1440 viewport, content column about 1045px wide (x 198 to 1243), so roughly 200px side gutters. Outer max-width 1728px. The hero product frame breaks out wider (x 158 to 1283, about 1125px).
- **Grid:** 3 columns with 20px gaps (cards 335px wide) for categories and stories. 2 columns (about 530/513) for the split feature section.
- **Section rhythm:** every section uses `padding: 160px 0`. The hero has 200px top and 80px bottom. The final CTA is `200px 0` inside an 80vh block (640 to 800px). The large padding is the main luxury here: one idea per screen.
- **Background alternation:** white sections, then a run of two very light grey sections (`rgba(64,64,64,.06)` over white, about #F4F4F4) for the stories, quote and fintech sections, then white again for the CTA. Hairline divider (1px, very light) after the logo strip.
- **Hero structure (centered, stacked):**
  1. Nav at 1045px width. Logo mark, then three text links (MCP / Customers / Pricing) on the left. Two social icons, a thin vertical divider and "Log in" on the right. No filled button in the nav.
  2. 3-line H1 at 80px, centered. Three square app icons (about 68px, radius about 16px) are set **inline inside the headline** between words and rotate between brands.
  3. 2-line grey subhead at 20px (one line for the value, one line for the proof number).
  4. Pill button pair: a black primary and a grey-tint secondary with a right arrow.
  5. About 110px below, a **framed product screenshot**: a light-grey rounded outer frame (radius about 40px, 40px padding) holding a white app window (radius about 24px) with a live-looking UI (nav, category columns, tabs, a 3-up card grid). The frame runs into the next section.
- **Section sequence:**
  1. Hero, centered text plus framed product UI (described above).
  2. Logo strip: a 14px grey label "Trusted by…", then 5 grey wordmarks in one centered row, then a hairline.
  3. Problem statement: left-aligned, two 44px paragraphs stacked. The first is near-black (the claim) and the second is mid-grey (the backstory). No image.
  4. "Animated search" row: a search icon plus a 44px typed phrase with a cursor ("Joyful onboarding|"). Below it is a **full-bleed horizontal carousel** of rounded grey tiles, each with a product screenshot and an app icon badge in the corner. Tiles have mixed widths (portrait phone, wide desktop).
  5. Centered H2 (2 lines) over a 3×2 grid of grey tiles (radius about 24px, about 330px tall). Each tile has a centered 20px/600 label at the top and a visual below it.
  6. Split feature: left has a 44px H2, a grey pill button, a 12px grey caveat next to it and a row of five 40px monochrome partner glyphs. Right has a 513px grey rounded panel holding a chat-style UI demo (prompt bubble on a grey tint, then a "Found 5 apps" result).
  7. Grey band, stories: centered 44px H2, a grey pill "Read stories", then 3 white cards (radius about 24px) with a customer wordmark at the top, an image area, and a 24px/652 headline at the bottom.
  8. Grey band, continued: a large pull quote with a heavy quote glyph, 44px text across 2/3 of the width, and an author chip (avatar, name, role) bottom-right.
  9. Grey band, upsell: two-tone 44px H2 (grey question line, black answer line), centered, with a 16px grey paragraph and a pill button. Faint outlined rounded-square icon clusters decorate both sides.
  10. Final CTA: white, 60px 2-line H2, a short origin-story paragraph, and the same black/grey pill pair as the hero. The white block has **large rounded bottom corners (about 40px)** and slides up over the footer.
  11. Footer: near-black (#141414), revealed underneath. Wordmark on the left. Three link columns on the right with grey 14px headers and white 16px links, plus small "New" pill badges. Bottom row has © on the left and legal links, a divider and social icons on the right.

## Typography
- **Family:** Saans (paid, by Displaay; variable 100–900) for everything. One family, no serif, no mono.
  - **Google substitutes:** **Inter Tight** (closest in feel at display sizes) or **Geist**. For body you can pair Inter Tight with Inter. Use the variable font so you can hit about 650.
- **Weights:** display and headings at **652** (between semibold and bold), buttons at 600, body at 440–456. Nothing lighter.
- **Scale (desktop):**
  - H1 80/80px, ls -0.6px (line-height 1.0)
  - Final CTA H2 60/60px, ls -0.6px
  - H2 / statement paragraphs 44/48px, ls -0.4px
  - Card headline 24/30px, 652
  - Tile labels 20/26px, 600
  - Hero subhead 20/26px, 440, grey
  - Body 16/22px, ls +0.2px, grey
  - Labels and small print 14/20 and 12/16, ls +0.2px
- **Casing:** sentence case everywhere and no eyebrows in caps. Headlines are short declarative sentences ending in a full stop, often broken into two lines on purpose ("X. / Y.").
- **Tracking:** negative on display sizes and slightly positive (+0.2px) on small text.

## Color strategy
- **Near-monochrome.** Ink #141414, grey text #707070, muted #ADADAD, white and a 6% grey tint for panels and bands. No brand accent hue in the UI chrome.
- **All color comes from content:** app icons in the headline, product screenshots, customer imagery. The chrome is grey so the product supplies the color.
- **Two-tone headlines:** grey is a second "voice" inside headlines (setup line in grey, payoff in black, or claim in black, backstory in grey).
- The primary CTA is solid ink black. Secondary buttons are a translucent grey tint (`rgba(64,64,64,.08)`), never outlined.
- Dark appears only once: the footer.

## Components & details
- **Buttons:** fully rounded pills (`border-radius: 9999px`), 44px tall, 16px horizontal padding, 16px/600, ls +0.2px. Primary is black with white text. Secondary is grey tint with ink text and an optional arrow icon. No shadows and no borders.
- **Cards and tiles:** grey-tint fill (about #F4F4F4) on white sections, or white cards on grey sections. Radius about 24px. No border, no shadow. Generous internal padding (about 40px).
- **Product frame:** a grey outer shell (radius about 40px) wrapping a white window (radius about 24px), which gives a soft bezel without device mockups or drop shadows.
- **Radii scale:** 9999 (pills), about 16 (icons), about 24 (cards), about 40 (big frames and the CTA block bottom corners).
- **Dividers:** a single 1px hairline under the logo strip, and a thin vertical rule between the nav icons and Log in. Otherwise separation comes from whitespace and background tint.
- **Icons:** monochrome glyphs (social, partner logos at 40px, search icon). App icons are the only colored icon elements.
- **Image treatment:** screenshots always sit inside a rounded grey tile with padding, never edge to edge. A small app-icon badge is pinned to the top-left corner of the tile.
- **Motion:** typewriter search phrase, rotating inline headline icons, auto-scrolling carousel and fade-in on scroll.

## Signature moves
1. **Inline objects inside the H1.** Small rounded image tiles (logos, product icons, avatars, photos) sit between words of a huge centered headline. This works for any brand that has visual "things" (client logos, product photos, team faces).
2. **Grey-on-grey framing instead of shadows.** Every visual sits in a tinted rounded container (outer frame about 40px radius, inner about 24px). This gives premium depth with zero drop shadows and keeps messy screenshots looking curated.
3. **Two-tone statement typography.** Large 44px paragraphs where one sentence is ink and the next is mid-grey, so prose reads like a headline. Use it for a problem/solution or question/answer section without any imagery.
4. **Monochrome chrome so the content supplies the color.** Black pills, grey tints and no accent color, so the client's product, photos or work are the only saturated things on the page.
5. **Big rhythm plus a reveal footer.** 160px section padding, one idea per section, and a white final-CTA block with rounded bottom corners that lifts off a dark footer.

## Don't copy
- The Mobbin logo mark and wordmark, the Saans font file and their exact headline wording ("Where teams and agents find designs that work.", "Find what works. Design what's next.", "Design research took hours…").
- Third-party app icons, screenshots and customer logos (Airbnb, Duolingo, Headspace, Cursor, OKX, Sanctum, etc.), their customer stories and the "John Bai" quote.
- The "Finance+" and "MCP" product framing and the origin-story line about the founder's Dropbox folder.
