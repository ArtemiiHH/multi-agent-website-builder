# Kairos Health design handoff

- **Direction:** The front desk (prospects/kairoshealthai-com/direction.md, kept from the earlier run). Reference patterns from references/obviously.ai.md: colour-coded job cards, flat white cards on a tinted band, one dark proof band, a two-step "call review" block with a contrasting result card, and a CTA banner card inside the container.
- **HTML:** prospects/kairoshealthai-com/design/index.html (1440px wide; Instrument Serif 400 and Inter 400/500/600/700)
- **Render:** prospects/kairoshealthai-com/renders/design.png (1440 x 6868)
- **Sections:** YC announcement, nav, split hero (one primary demo button, with the free call review as a text link; Bar & Smith photo; an illustrative 3-step call flow), platform (Inbound / Outbound / Analytics) with the software compatibility list, Pecan Dental results band plus Cooper / Sandy / Bar & Smith cards, a "See Kairos at work" band (coverage, conversation, scheduling, follow-through), the free call review, CTA band, footer.
- **Audit fixes:** the hero shows what happens to a call. It has one main action instead of three. Pecan figures and Jose's quote sit in one panel, and that panel is the second section after the platform. Software compatibility moved up into the platform section.

## Claims
- The only metrics used are Pecan Dental's: 1,200+ calls handled per month and $21K+ average monthly dental production. Both are attributed to Pecan Dental, McAllen, Texas.
- These quotes are verbatim from the source: Jose Rodriguez (shortened by dropping its last sentence) and Sandy (Barlow Family Dentistry). The Cooper Orthodontics copy is the site's own wording.
- "24/7", "Backed by Y Combinator (YC F26)", "HIPAA compliant" and the list of systems all come from the live homepage or footer.
- All UI recreations are labelled Illustrative / Sample / Example. Analytics values are `[Sample]`.

## Unresolved placeholders
- Bar & Smith card: `[Customer quote from Bar & Smith Dental]`, `[Name]`, `[Role]`
- Call review result card: `[Your estimate]`
- Analytics card rows: `[Sample]`
- Avatars are initials only, because no headshots exist for Jose, Sandy or Dr. Cooper.

## Import risks
- Instrument Serif has a single 400 weight. Check after import that Figma has it and hasn't substituted another font.
- pecan.webp must be inlined by inline.mjs. Check that the WebP data URI decodes in Figma.
- The Pecan photo uses `object-fit: cover` with `min-height: 560px` inside a grid cell. Its crop may shift on import.
- Toggles, pills and step numbers are small nested flex boxes with no absolute positioning. Inline `style` colours are used only on the three hero step numbers.
- Nothing uses pseudo-elements, transforms, filters or background images.

## Coordinator review
- The Bar & Smith story card has only a placeholder quote. You can drop it or fill it if outreach would rather show only sourced proof.
- The heading "Keep your front desk in the loop." wraps with a one-word last line. This is minor, and the copy is the site's own.

## Coordinator fixes applied
- Chips, pills, tags, badges and system chips now have 8–12px inner padding instead of 4px.
- H1 is now 64px on two lines: "Patient calls answered. / Visits booked, day and night." The demo button, photo and call flow all sit above the 900px fold.
- Every size is a fixed px value. There are no vw, clamp() or percentage gaps.
