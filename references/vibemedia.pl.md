# vibemedia.pl
**Mood:** quiet, playful, gallery-like, confident, crafted
**Best for:** design/creative studios, freelancers and portfolios, product/game studios, agencies with strong visual work, any brand whose product screenshots or imagery can carry the page

Note: this is a personal design portfolio (English, despite the .pl domain). Almost all of the page is large work media. The text is minimal. Many sections fade in and videos load lazily, so a static full-page capture comes out mostly blank. The values below come from scroll-through viewport captures and computed styles.

## Layout
- **Container:** media frames are 1267px wide inside a 1440 viewport, which leaves about 86px gutters on each side (about 6% each). There is no visible grid, and everything is centered on one axis. Paired tiles are split 2-up (626px + 16px gap + 626px). The text measure is narrow: captions are about 680px wide and centered, and the footer headline wraps at about 470px.
- **Rhythm:** media stacks with only 16px between frames inside one project, then 140–200px of empty white between projects. Big tight clusters separated by long silences.
- **Hero:** fits exactly in the first viewport, all center-aligned. From the top:
  1. A small handwritten-signature logo at the top center (about 120px wide). It is the only nav, with no menu links.
  2. A large multi-line statement (48px) in mid-grey. The key nouns sit in **inline pill chips**: a light-grey rounded capsule (#f8f8f8, radius 32px) with a colorful 48px icon and the word in black. A pattern like "I build [chip] , shape [chip] and ship [chip] for brands like:". The chip words rotate/animate.
  3. A row of 7 monochrome client logos (about 40px tall, evenly spaced, about 900px wide).
  4. A 2-line grey 16px status line with the email and LinkedIn as black inline links.
  5. The top edge of the first project's media rises from the bottom of the viewport like a tab. Its top corners are rounded and its bottom corners **flare outward (concave)**, so it reads as a drawer pulled up from the page edge.
- **Section sequence:**
  1. Hero statement + logo strip + contact line (centered text block)
  2. Project 1: a left-aligned metadata definition list (years / name / My Role / Description / Focus, 2 narrow columns about 350px total), then a full-width 16px-radius media frame (4:3 or 16:9 video), then a centered grey caption
  3. More media for the same project: full-width frames alternating with 2-up tile pairs on a tinted background, each run ending with a one-line centered caption
  4. Phone-mockup band: two device frames side by side, then a single centered device (vertical pacing break on white)
  5. Projects 2–5 repeat the same template (metadata list, then hero media, then tiles, then caption). Each project has its own tile tint (warm beige for one, cool light grey for another)
  6. Footer CTA: a large black 48px statement centered, surrounded by scattered floating icon stickers, then a "Say hello" chip with a grey trailing sentence
  7. A 3-column centered list of client names in grey 14px, then the signature logo again, then "year · Download CV"
- **Persistent UI:** a small fixed dock at bottom center (white capsule, about 128x48, with a cursor toggle / mascot / dark-mode toggle). A purple speech-bubble tooltip above it types out a witty one-liner that changes for each project in view.

## Typography
- **Family:** one sans for everything, Google Sans Flex (variable; it is on Google Fonts). Weight 560 is used almost everywhere, a "medium" between regular and semibold. Headings and body share the weight, so hierarchy comes only from size and grey vs. black.
- **Scale:** h1 48px/48px (lh 1.0), ls -0.48px (-1%). Footer h2 48px/50.4px. Status line 16px/24px. Body, metadata and captions 14px/19.6–21px. Small UI 12px. Nothing sits between 16 and 48, which is a deliberate jump.
- **Letter-spacing:** -1% on every size (-0.14px at 14, -0.48px at 48).
- **Casing:** sentence case everywhere. No uppercase eyebrows and no labels.
- **Two-tone text:** connective words are mid-grey (#808080) and the key words are black. Body is #777 / #8d918d, and labels or names in metadata are black.

## Color strategy
- White page, near-monochrome UI (black, two greys, #f8f8f8 chip fill). All the color comes from the work itself (media, product UI) and from small colorful icons in the hero chips and footer stickers.
- Each project gets a single soft **tint surface** for its tile backgrounds (a warm beige like #ebe6d5, or a cool #ebebeb) that matches the mood of that work. The tint is never applied to the page.
- One playful accent (lavender/purple) is used only on the floating tooltip.
- Client logos are pure black, never colored.

## Components & details
- **Inline chips:** pill-shaped, 32px radius, #f8f8f8 fill, 24px horizontal padding, icon plus word at full heading size. They work as a typographic device, not as buttons.
- **Media frames:** 16px radius, no border, no shadow, edge to edge in the container. Images and video fill the frame (cover).
- **Tile pairs:** 2-up, 16px gap, 16px radius, flat tinted fill, objects or illustrations centered with plenty of padding.
- **Metadata block:** a `<dl>` with right-aligned black labels on the left ("My Role", "Description", "Focus") and grey values on the right. Small (14px) and placed at the far left, so it contrasts with the centered page.
- **Captions:** one or two lines, 14px grey, centered under a media run. They read like museum labels.
- **Buttons:** almost none. The CTA is a text link (email) or a chip ("Say hello" with an icon). There are no filled primary buttons on the page.
- **Icons:** chunky outlined sticker icons with thick black strokes, some filled with one bright color. Used as decoration in the hero chips and the footer.
- **Device mockups:** realistic phone frames on pure white, two side by side and then one centered.
- No dividers, no shadows (except subtle ones on the dock). Section breaks are made only by whitespace.

## Signature moves
1. **Headline with inline icon chips.** Write the value proposition as one sentence. Put the 2–3 key nouns in rounded pill chips with a colored icon at full headline size, and set the connecting words in mid-grey. The result is scannable, playful and premium. It works for any brand: "We [insure] homes, [protect] cars and [cover] travel".
2. **Next section peeking up like a drawer.** The hero ends with the top of the next media block showing at the bottom of the first viewport, with outward-flared bottom corners. It invites scrolling and makes the page feel built rather than stacked.
3. **Media-first, text-last pacing.** Large 16px-radius full-width frames and 2-up tiles with 16px gaps, then long white pauses (150px or more) between chapters, with one grey caption line per chapter. Let the product or photos do the talking and keep copy to labels.
4. **One weight, two greys.** A single sans at a medium weight (about 560), -1% tracking, sizes only 14/16/48. Hierarchy comes from black vs. grey and from size jumps, not from weight. This looks calm and expensive.
5. **Per-chapter tint surfaces plus a tiny persistent personality element.** Give each content chapter its own muted tint behind its tiles, and add one small fixed UI element (a bottom dock or tooltip) with a contextual one-liner. It adds warmth without cluttering the layout.

## Don't copy
- The handwritten "m.borowski" signature logo, the GrumpyWizzard avatar, and the purple mascot in the dock and its typed quips ("Marcin led this one.", "Fancy cars. Fancy site.", and so on).
- The specific sticker-icon set (flask, magic wand, gamepad and the others) and the scattered-sticker footer artwork. Draw your own icons if you use the pattern.
- The client logos and names, project content (Persona, Stack, V1rage, Ultimate Champions, Noinnn) and all imagery or videos.
- The exact headline wording ("I build ... shape ... and ship ... for brands like:") and the footer line ("I enjoy building new things and improving what already exists.").
