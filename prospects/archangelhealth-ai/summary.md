# Archangel Health: redesign summary (2026-12-13)

**Figma:** https://www.figma.com/design/iVK5LO5av3LkwCzGEz5HYm
Pages: `Before` · `V1 Clinical blueprint` · `V2 Medical journal` · `V3 Quiet letter` · `V4 Grade every step`.
Each variant is editable layers imported from the HTML, with fonts verified, a 1440px width and named sections.

**Before/after images:** `renders/compare-vN-fold.png` (first screen only, best for email) and `renders/compare-vN.png` (full length; the "before" is only one screen tall)
**HTML sources:** `variants/vN/index.html` (full renders in `renders/vN.png`)

## Context
- The live homepage (archangelhealth.ai) is a one-screen "About Us" stub.
- The same domain also serves a fuller, unlinked light-mode site (`/products`, `/mission`, `/physicians`, `/for-health-systems`, `/data-contributors`). Its copy is in `pages/`.
- It is likely an unlaunched redesign, so check whether it has gone live before sending anything.

## Directions
| # | Name | Reference | One line |
|---|------|-----------|----------|
| V1 | Clinical blueprint | stripe.com | Light ruled-grid page with light two-tone headlines and a logo-gradient hero holding an EHR sandbox mock. Reads as enterprise-credible. |
| V2 | Medical journal | melius.com | Fraunces serif on a dot-grid canvas. The hero is a wired "task → model answer → physician correction → rubric score" workspace. |
| V3 | Quiet letter | pulsor.studio | Keeps their dark brand: a narrow founder-voice column, a full-width product carousel and a dot-matrix logo footer. Closest to who they are today. |
| V4 | Grade every step | chargeflow.io | Huge uppercase headlines and a dashed-circuit hero diagram of Retrieve → Reason → Act → Document with physician grades. The loudest option. |

**Recommendation:** send **V2**. It shows what "physician-verified" means in the first screen with a worked clinical example, and the serif keeps their existing Fraunces identity. It is also the most distinctive next to typical AI-infra sites. **V4** is the alternative if the email needs to stop the scroll.

## Cold-email hooks (from the audit)
- Your sharpest line, "Physician-verified reinforcement learning environments", only lives in your meta description. Visitors see "About Us". I tried a version that leads with it.
- A lab buyer reaching the homepage has one small "Contact us" link and no way to see what a sample record or graded trace looks like. I mocked up a hero that shows a physician correcting a model step by step.
- Your products page is good, but nothing links to it from the homepage. Here's a homepage that carries that story above the fold.

## Placeholders to fill before showing
- A customer quote, name and role.
- Three metrics: environments shipped, physician evaluators and specialties covered.
- All UI mocks use labelled illustrative sample data.
- The benchmarks are listed as benchmarks the work is designed around, not as customers.
