# Archangel Health: redesign directions

Prospect: https://www.archangelhealth.ai/ (the live homepage is a one-screen "About Us" stub)
Date: 2026-12-13

## Shared ground rules for all variants

**Content sources, all real:**
- `content.json` and `audit.md`.
- `pages/*.txt`: the copy from the prospect's own unlinked pages (`/products`, `/mission`, `/physicians`, `/for-health-systems`, `/data-contributors`). It is fair to use, word for word or tightened. Read `pages/README.md` first.
- Screenshots of those pages are in `shots/hidden-*.png`, for content reference only. Do not copy their layout; follow your direction.

**What the page has to sell:**
- **Positioning:** "The post-training stack for medicine." / "Making capable models reliable and safe." / "Physician-verified reinforcement learning environments."
- **Audience:**
  - Frontier AI labs: training and evaluating general models.
  - Applied medical AI companies: building for clinical workflows.
  - Healthcare organizations: from providers to life sciences.
- **Products, in order (use the real sub-items):**
  1. RL environments: tool-calling EHR environments with a 4-step agent workflow (Retrieve, Reason, Act, Document), physician-graded at every step, plus long-horizon medical tasks.
  2. Post-training data: SFT, RLHF, red teaming, rubric and verifier-based RL.
  3. Datasets and evals: off-the-shelf, multimodal, custom; "See a sample record →".
  4. Labeling as a service: Review, Correct, Verify.
  5. Medical Guideline Benchmark, marked "Coming soon".
- **Workflows covered:**
  1. Clinical reasoning
  2. Imaging interpretation
  3. Clinical documentation and RCM
  4. Registry abstraction
  5. Guideline and evidence synthesis
  6. Care management and referrals
- **Trust line:** "Real · De-identified · IP-cleared · Never resold beyond license".
- **Data path:** Your record → De-identified → Watermarked → Licensed & paid → Never resold.
- **Mission lines:**
  - "Verification is the scarce input in medical AI."
  - "A 70% benchmark score is not enough when a patient is downstream."
  - "The people who carry the consequences should define what correct means."
- **Physician network:** real de-identified cases; physicians annotate, correct, refine and rate model reasoning. You may say it is a paid network of physician evaluators. Don't put the hourly pay rates on a buyer-facing page.
- **Proof:** "Backed by Y Combinator" is the only real proof.

**Hard rules:**
- **Benchmarks are not customers.** The benchmark list (HealthBench and HealthBench Professional by OpenAI; PhysicianBench and MedHELM by Stanford; MedAgentBench by Stanford; MedCalc-Bench by NIH) is "benchmarks the products are built for". Present it as a list of benchmark names with their publishers in text. Never present it as a logo wall, partners or customers.
- **No invented proof.** Any testimonial, customer logo or metric must be a clearly marked placeholder, e.g. `[Lab customer quote]` or `[Metric: environments shipped]`.
- **No personal emails.** Don't show the berkeley.edu addresses. The CTA is a button ("Get data" / "Talk to us" / "Get in touch").
- **Primary CTA:** "Get data". Secondary: "See a sample record" or "Talk to us". Use the same primary CTA in the nav, the hero and the final CTA.
- **Brand:**
  - Logo: `assets/logo-mark.png` (winged mark, orange→yellow→green gradient), shown next to the text wordmark "Archangel Health". Don't rely on the tiny script inside the mark.
  - Brand colours: green accent `#6cc15b` (dark) / `#4ca63c` (light); neutrals `#0a0a0a`, `#f2f3f0`, `#a4a6a1`, `#f6f6f3`, `#1a1b1a`, `#5a5c58`; logo gradient `#f0a848` → `#d8c048` → `#60a830`.
  - Brand fonts: Fraunces, Instrument Sans, IBM Plex Mono. All are Google Fonts. Directions can keep or change them as specified below.
- **Visuals:** the prospect has no product imagery. Build product visuals as HTML/CSS UI recreations of what the copy describes: a sandbox EHR patient chart with an agent trace, a physician rubric card, a de-identified record preview and so on. Keep them clearly illustrative and use realistic but generic, obviously sample data (e.g. "Patient 0421 · de-identified"). Never imply a real customer. Label one "Illustrative" in small text, as the prospect does.
- **Page structure:** nav → hero → at least 4 sections → final CTA → footer, at a 1440px width.
- **Import-friendly code:** flex/grid, explicit gaps, no absolute-positioned decoration. Where a direction needs glow or texture, use simple gradients on real elements that degrade gracefully.

---

## V1 "Clinical blueprint" (light, precise, enterprise-credible)
**Reference brief:** `references/stripe.com.md`

**Layout plan:**
1. **Nav:** white, logo + wordmark left; links Products · For health systems · Physicians · Data contributors · Mission; "Log in" text link and a solid "Get data ›" button on the right.
2. **Hero:**
   - Use the blueprint frame: two full-height vertical hairlines on a 1264px wrapper, with a horizontal hairline under every section.
   - Left (7 columns): a small eyebrow "Backed by Y Combinator" with a small orange YC square; then ONE two-tone paragraph-headline at about 52px, weight 300: "The post-training stack for medicine." in ink, continuing in muted slate: "Physician-verified RL environments, data and evals that make capable models reliable and safe."; then the buttons "Get data ›" (solid) and "See a sample record" (outlined).
   - Right (5 columns): a large gradient artwork panel built from the logo's orange→yellow→green, as soft CSS linear and radial gradients on a rounded block. A recreated "Sandbox EHR · Patient chart" UI card floats on it (Encounters ✓ / Lab results ✓ / Medications ✓, with an agent step list).
3. **"Who we build for" row:** a 3-column hairline-divided row (Frontier AI labs / Applied medical AI companies / Healthcare organizations), each a bold lead-in followed by muted text.
4. **Product bento on a pale cool-grey band:**
   - A two-tone H2: "Five products. One post-training stack." / "Each graded by physicians who carry the consequences."
   - Then mixed-width cards with 16px gaps:
     - RL environments: a 2/3 card holding the 4-step agent trace mock.
     - Post-training data: a 1/3 card listing SFT / RLHF / Red teaming / Rubric RL.
     - Three equal cards: Datasets & evals (a de-identified record mock), Labeling as a service (Review → Correct → Verify), Guideline Benchmark ("Coming soon" pill).
5. **Dark navy chapter: "Verification is the scarce input in medical AI."**
   - The three mission lines as large two-tone statements.
   - Then a 4-column row of the physician workflow: Case → Response → Judgment → Graded.
6. **"Built for the benchmarks labs report":** a ruled table or list (benchmark | publisher) with ↗ arrows. Text only, no logos.
7. **Workflows covered:** a 3×2 hairline grid of the six workflows with numbers 01–06.
8. **Data trust:** the 5-stage path (Record → De-identified → Watermarked → Licensed → Never resold) as a horizontal stepper connected by hairlines, plus the trust line.
9. **Proof placeholder band:** one quiet case-study card marked `[Customer quote: frontier lab or applied medical AI team]` with `[Name, role, company]`, next to a 3-up stat row of `[Metric]` placeholders.
10. **Final CTA:** pale grey; a two-tone H2 "Tell us what you're building." / "We'll show you a sample record and an eval built to spec."; buttons "Get data ›" and "Talk to us".
11. **Footer:** 4 columns (Products, Company/Mission, Join: Physicians · Data contributors, Legal), "Berkeley, California", "Backed by Y Combinator" and the © line.

**Type:** Inter Tight at 300 for every heading (two-tone, -0.02em) and Inter at 400 for body. Scale: hero 52/1.1, H2 40/1.1, H3 24/1.15, body 18/1.5 lead and 16/1.5. Sentence case, and headlines end with a full stop.

**Palette:** white and #F7F8F6 surfaces, ink #1a1b1a, slate #5a5c58, one dark chapter in a deep green-black (#0F1A14, not navy). The single interactive accent is the brand green #4ca63c (buttons, links, icon strokes). All the vivid colour lives in the gradient artwork, built from the logo's orange→yellow→green.

**Fixes:** audit items 1 (no value prop), 2 (no CTA), 3 (products not broken down), 5 (thin trust: adds the trust line, data path and structured placeholders), 6 (adds concrete samples) and 8 (no nav).

---

## V2 "Medical journal" (warm editorial serif on a canvas)
**Reference brief:** `references/melius.com.md`

**Layout plan:**
1. **Nav:** a floating rounded panel inset from the edges on a light dot-grid canvas. Logo + wordmark, links, and an orange-free solid "Get data" button in brand green.
2. **Hero:**
   - A centred serif H1 at 64px, weight 400: "The post-training stack for medicine."
   - Sans subhead: "Physician-verified RL environments, post-training data and evals for frontier labs and medical AI teams."
   - Two buttons. Below them, a pale-yellow highlighter chip: "Backed by Y Combinator".
   - Below the hero copy, a wide inset rounded panel shows the product as a workspace: a pinned "Task" card on the left (a de-identified case prompt) wired by thin green connector lines to three framed outputs on the right (Model answer → Physician annotation → Rubric score). Each frame gets a small mono label (`ENV / EHR-SANDBOX`, `GRADER / PHYSICIAN`, `RUBRIC / 4.2`, clearly sample data).
3. **"Who we build for":** three white cards on the dot grid.
4. **Product suite:** stacked serif H3s with numbered mono labels ("01 / Practice in context" … "05 / On the horizon"). Each row has a short description and real sub-items as yellow-highlighter chips, alternating with small framed UI vignettes.
5. **Dark canvas chapter (warm near-black dot grid): Mission.**
   - A serif pull-quote: "A 70% benchmark score is not enough when a patient is downstream."
   - Two short sans paragraphs, and "Written by the founders" with names and roles in text (no photos).
6. **Physicians in the loop:** the four steps (Case → Response → Judgment → Paid) as framed cards wired left-to-right with green lines.
7. **Benchmarks + workflows:** a two-column split. Left: the benchmark list as a typographic index (serif names, mono publishers). Right: the six workflows as a numbered list.
8. **Data, protected at every step:** the five stages as a vertical timeline of white cards on the dot grid, plus the trust line in mono caps.
9. **Proof placeholder:** one large serif quote panel `[Customer quote]` + `[Name, role, organisation]`.
10. **Final CTA:** an inset rounded dark panel; serif "Tell us what you're building."; buttons.
11. **Footer:** a raised panel overlapping a huge faded "Archangel" serif wordmark.

**Type:** Fraunces (opsz 144, 400, -0.02em, line-height 1.0) for headings, which keeps the brand's own serif; Instrument Sans 400/500 for body and UI; IBM Plex Mono 11–12px for labels (the brand's own mono). Scale: H1 64, H2 52, H3 32, body 17/1.55, UI 14.

**Palette:** light canvas #F3F3EF with #DADAD4 dots and white cards; dark canvas #121311 with #262824 dots. One hot accent: brand green #4ca63c, darkened to #3E8E31 for contrast on text, used for every CTA, connector wire and active tag. One highlighter: a pale butter yellow #F4EBB0 drawn from the logo's yellow, used for chips and the YC badge. Full colour appears only in one showcase band: a soft orange→yellow→green logo gradient behind the hero workspace panel.

**Fixes:** audit items 1, 2, 3, 4 (the physician process explained visually), 6 and 7 (brand flavour now serves the story: the serif and mono carry the identity, and the dictionary flourish is dropped or reduced to a footer note).

---

## V3 "Quiet letter" (dark, restrained, founder-voice)
**Reference brief:** `references/pulsor.studio.md`

The closest to their current dark brand, but it actually sells.

**Layout plan:**
1. **Nav:** minimal, on near-black. Logo mark + wordmark left; on the right "Products · Physicians · Mission" in 73% white and a small white pill "Get data".
2. **Hero, all in one narrow left-aligned column (about 600px, starting at x≈420):**
   - A mono eyebrow: `BERKELEY, CALIFORNIA · BACKED BY Y COMBINATOR`.
   - The H1 at about 40px. This is bigger than pulsor's 28px on purpose: the audit's #1 problem is a missing value proposition, so it must read instantly. "The post-training stack for medicine."
   - Then three short grey story paragraphs with key phrases lifted to white/500, built from their real copy: what they build (RL environments, physician demonstrations), who it's for (frontier labs, medical AI companies, health systems) and why it matters ("A 70% benchmark score is not enough when a patient is downstream.").
   - Two pills: "Get data" (white) and "See a sample record" (6% white).
3. **Full-bleed breakout: the product as a carousel row.** Three dark UI cards across the full width: Sandbox EHR agent trace (centre, full brightness), Physician rubric (left, dimmed) and De-identified record (right, dimmed). Use opacity, not blur/transform.
4. **Back in the column: "What we provide".** A short grey sentence heading, then the five products as a compact list. Each row: mono number, white name, grey one-line description and real sub-items inline, separated by 4% white hairlines.
5. **"Who it's for" written as a sentence**, with three small icon chips inline, then a 3-column text list.
6. **"How physicians grade":** four numbered lines (Case / Response / Judgment / Graded) in the column.
7. **"Built for the benchmarks labs report":** a sentence plus a 2-column plain text list (benchmark — publisher, ↗). No logos.
8. **Data trust:** a short paragraph and the 5-step path as a single mono line with arrows: `RECORD → DE-IDENTIFIED → WATERMARKED → LICENSED → NEVER RESOLD`.
9. **Proof placeholder:** one quote block in the column `[Customer quote]`, styled like a letter excerpt.
10. **Final CTA:** in the column; "Tell us what you're building." plus a white pill. Below it, a giant faint dot-matrix rendering of the winged mark as the footer texture. Build it as a CSS grid of small dots coloured by row and column so it imports as layers. If that's impractical, use a large low-opacity `logo-mark.png` with a dot-pattern overlay made of an actual grid of elements.
11. **Footer:** small links row and the © line.

**Type:** Inter Tight 600 for the H1, -0.02em; Inter at 400/450 (variable) for body, 500 for emphasis; IBM Plex Mono 12px uppercase for eyebrows (the brand's own mono). Scale: H1 40, section headings 18 in 73% white, body 17/1.6, small 14. Hierarchy comes from colour, not size.

**Palette:** background #0a0a0a (the brand's own); text ramp #f2f3f0 / #a4a6a1 / 55%; surfaces are white at 4–6%. The single brand touch is green #6cc15b: used ONLY on the ✓ ticks in the UI mocks, the active step and link underlines (the brand already uses it this way). The logo gradient supplies the only other colour.

**Fixes:** audit items 1, 2, 3, 5 (the trust line plus a structured proof slot) and 7 (keeps the brand's mood and dark default but puts the buyer information first). This is the "same soul, actually converts" option.

---

## V4 "Grade every step" (bold, technical, high-contrast)
**Reference brief:** `references/chargeflow.io.md`

**Layout plan:**
1. **Nav:** on black; logo left, uppercase 13px links, a solid brand-green pill "GET DATA ↗".
2. **Hero:**
   - A centred uppercase H1 at 96px, line-height 0.85, in three lines: "THE POST-TRAINING / STACK FOR / MEDICINE."
   - Grey subhead with white key phrases: "Physician-verified **RL environments**, **post-training data** and **evals** that make capable models reliable and safe."
   - Two pills. A "Backed by Y Combinator" eyebrow pill above the H1.
   - Below, a dotted-line "circuit" frame holds the 4-step agent workflow as a diagram: RETRIEVE → REASON → ACT → DOCUMENT. Each node is a dark card with a short line of copy, joined by dashed lines with small green diamond markers. Caption in mono: "ILLUSTRATIVE WORKFLOW · PHYSICIAN-GRADED AT EVERY STEP".
3. **Value row (black):** three columns (FRONTIER AI LABS. / APPLIED MEDICAL AI. / HEALTHCARE ORGS.), each with a sober grey explanation and a short punchline in the yellow-lime highlight colour.
4. **White chapter (the product detail):** an uppercase H2 "FIVE WAYS TO MAKE MODELS SAFE AT MEDICINE." Then five product blocks in a bento with dotted dividers. Each block has a 28px uppercase H3, sentence-case card titles for the sub-items and a small UI mock where it helps (EHR sandbox, rubric scorecard, de-identified record). The Guideline Benchmark carries a "COMING SOON" pill.
5. **White chapter, continued:**
   - "BUILT FOR THE BENCHMARKS LABS REPORT.": a 3×2 grid of text tiles (benchmark name + publisher in mono + ↗). Text only, with a small caption "Benchmarks our environments and data are designed around." to make clear these are not customers.
   - "WORKFLOWS WE COVER.": six numbered rows.
6. **Back to black: "VERIFICATION IS THE SCARCE INPUT."** The 70% benchmark line as a huge yellow-lime punchline. Below, the five-stage data path as a dotted-line pipeline with diamond nodes.
7. **Proof placeholder:** a dark card with a big `[Metric]` and `[Customer quote]`, clearly marked.
8. **Final CTA:** black; an uppercase H2 "TELL US WHAT YOU'RE BUILDING." and a green pill. Dotted connector lines lead into it from the section above.
9. **Footer:** black, 4 columns, the trust line in mono caps, YC mention.

**Type:** Archivo 800 for headings (uppercase, -0.02em, line-height 0.85–0.9); Inter 400/500 for body; IBM Plex Mono for captions. Scale: H1 96, H2 56, H3 28, card titles 20 (sentence case), body 16/1.5, two-tone grey/white.

**Palette:**
- Base: black #0a0a0a, cards #141514 with 1px #262826 borders, and a long white middle chapter on #f6f6f3.
- Two accents with strict jobs:
  - Brand green #6cc15b: every action, diagram node and diamond.
  - Logo yellow-lime #d8c048: only the big promise punchlines, on dark backgrounds only.
- Orange #f0a848 appears only inside the UI mocks, as a "flagged / needs correction" state in the physician annotation.

**Fixes:** audit items 1, 2, 3, 4 (the graded workflow is the hero visual), 6 (concrete diagrams) and 8 (nav). This is the most different from the current site: a loud option for an email that has to stop the scroll.
