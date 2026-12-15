# HABU design handoff

- **HTML:** prospects/buildhabu-com/design/index.html (1440px, self-contained, Hanken Grotesk 400/500/600/700)
- **Render:** prospects/buildhabu-com/renders/design.png (1440 x ~5050)
- **Direction:** prospects/buildhabu-com/direction.md (reference: references/mobbin.com.md)

## Unresolved placeholders
- None. The founder photos are now real headshots downloaded from the live /about page (CSS background images on cdn.ploy.ai): assets/founder-bryan-tharalson.webp (source 42c623cd-slurp-bryan.webp, cropped to 680x690 to remove a black line along the top edge) and assets/founder-junhao-chen.webp (source 22ffb39d-screenshot-2026-11-23-at-11.20.06-pm.webp, unchanged 578x814). Both are shown at 160x200 with object-fit: cover.

## Import risks
- Hanken Grotesk must be available in Figma (it is a Google Font). Check for substitution after import.
- The logo is a webp with a transparent background. Confirm that inline.mjs embeds it and that it stays crisp at 98x40.
- The hero headline uses a `<br>` with a coloured `<span>`. Check that the two-tone text stays as one text layer with mixed fills.
- Square label markers are 10px empty spans. They may import as tiny frames and can be renamed or flattened.
- The headshots use object-fit: cover with object-position 50% 25%. Check that the Figma image fill crops the faces the same way.
- No absolute positioning, transforms, filters, pseudo-elements or background images are used.

## Coordinator review
- The "$5M to $20M" equity check range and "Bryan replies within 2 business days" come from the company-facts page (FAQ). They are real, but confirm the prospect is comfortable having them on the homepage.
- The 20% faster / 10% lower cost / 20% higher returns figures from the live hero were left out on purpose (company-facts calls them goals, not results).
- The construction image is labelled ILLUSTRATIVE because the investor page uses it as an illustration, not as a HABU project.
