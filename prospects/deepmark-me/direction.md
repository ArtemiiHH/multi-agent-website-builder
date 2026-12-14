# DeepMark: direction "Provenance, engineered"

**Reference brief:** `references/stripe.com.md`. Its patterns:
- a visible blueprint frame (vertical hairlines plus a hairline between every section);
- light-weight display type with two-tone sentences (dark lead clause, then a muted continuation);
- calm chrome with loud art: all colour lives in one gradient artwork;
- a bento grid of recreated product UI;
- "proof as rhythm" every other section.

Why it fits: DeepMark sells trust infrastructure to compliance-minded enterprises (banks, healthcare, telecom, media). Their current dark, waveform-heavy site reads like a lab demo. A light, engineered, Stripe-style page reads as "dependable infrastructure for regulated companies", and it is a striking before/after.

**Content sources:**
- `content.json`, `audit.md`, `pages/home.txt`, `company.txt`, `contact.txt`.
- `docs-*.txt` for API and SDK facts.
- `blog-vigil-joins-c2pa.txt`, `blog-vigil-vs-meta-audioseal.txt`, `blog-iclr-2025-accepted.txt`, `blog-eeml-2026-awards.txt`, `blog-ortana-partnership-nab-2026.txt`.
- All of it is their own published copy.

**Assets:**
- `assets/logo.png` (wordmark, check it works on light; if it is white-only, use `logo-mark.svg` plus the text "DeepMark" in the heading font).
- `assets/proof/*` (Deepgram, Confident Security and Pencil logos and headshots; the YC svg).
- Skip the dark stock photos.

## Layout plan (1440; 1264px frame with full-height 1px vertical hairlines; 1232px content)
1. **Nav (white).**
   - Left: the mark + "DeepMark".
   - Centre: Products · Developers · Company · Docs · Blog.
   - Right: "Sign in" (text, links to app.deepmark.me) and the primary button "Request a demo ›".
2. **Hero. It must speak to BOTH products.**
   - Left 7 cols:
     - an eyebrow "Backed by Y Combinator · Registered on the C2PA Soft Binding list";
     - a single two-tone paragraph headline, 52px weight 300/400: "**Invisible, machine-readable identity for AI media.** Mark AI audio, images and video for EU AI Act Article 50, and prove a live AI call comes from an authorized agent.";
     - buttons "Request a demo ›" (solid) and "Read the docs" (outline).
   - Right 5 cols: a gradient artwork panel built from their cyan (#03d3d7 / #1ff0f1 / #073b45, soft linear + radial gradients on a rounded block). On it floats a recreated **verification card**:
     - "Incoming call · AI agent";
     - "✓ Verified by DeepMark";
     - "Agent ID: acme-support-01";
     - "Payload: 128-bit";
     - "Result in a few seconds of audio".
     - Tag it "Illustrative". Real UI facts only; no "100.00%" claims beyond the sample.
3. **Customer logo strip** directly under the hero: "Working with" + the Deepgram · Confident Security · Pencil logos, monochrome.
   - Then, separately and labelled honestly: "Research cited by Meta, Microsoft and Adobe" as a small muted text line, NOT as logos in the customer row.
4. **Two products, bento (pale cool-grey band).**
   - H2 two-tone: "Two products. One invisible signal." / "Built on six years of watermarking research."
   - A 2-column bento:
     - (a) **Content marking & detection**: audio, image, video → detect on demand. Mock: a file list with "marked ✓" badges and a detection result. Copy about EU AI Act Article 50 and the Code of Practice.
     - (b) **Voice agent authentication**: an identity embedded in live AI speech that survives VoIP, codecs and the phone network. Mock: a call waveform as simple bars with an identity chip.
   - Below, 3 small cards: Deploys in your infrastructure (SDK / REST API / on-prem / VPC) · No added latency in streaming mode · Detection from a few seconds of audio.
5. **Metric band (dark chapter, a deep teal-black #062a30 instead of navy).** Big light-weight numbers from their own copy:
   - "128-bit" with "payload capacity";
   - "~30,000 s" with "of audio per GPU-second on an L40S";
   - "6.4×" with "faster than Meta's AudioSeal (their benchmark)";
   - "0 ms" with "added latency in streaming mode". Only use this if the copy literally says "no added latency"; write "No added latency" as text, not a number.
   - Then a credentials row: ICLR 2025 · 2 Best Poster Awards, EEML 2026 · C2PA Soft Binding list (me.deepmark.audio.vigil.128).
6. **Developers.** A split layout.
   - Left: copy from the docs ("SDK, REST API, or on-prem/VPC"), plus links to API docs and open source (their open-source repos named in the docs files).
   - Right: a code card with a short realistic request to their documented audio-watermarking endpoint. Use the endpoint and field names ONLY from `docs-api-audio-watermarking.txt`; if they're unclear, keep it generic and label it "Illustrative".
7. **Testimonials (proof as rhythm).** One featured case-study card (Deepgram: Scott Stephenson, CEO, full quote, headshot), next to two smaller quote cards (Confident Security: Jonathan Mortensen, PhD, CEO; Pencil: Arjun Gupta, PM). Real, word-for-word quotes only.
8. **Use cases.** A hairline 3×2 grid: generative AI & voice platforms · contact centers · banks & insurers · healthcare · telecom · media production. Use the use-case names/copy from their site; no stock photos.
9. **Security & compliance.** A two-tone statement: "**Your content never leaves your network.** Deploy DeepMark in your own infrastructure and meet EU AI Act Article 50 transparency obligations." Plus 3 bullet facts from their copy. Merge their repetitive sections into this one.
10. **Final CTA (pale grey).** Two-tone H2: "Make your AI media verifiable." / "Talk to the team about marking, detection or voice authentication." Buttons: "Request a demo ›" and "Read the docs".
11. **Footer.** 4 columns (Products, Developers: Docs/API/Open source, Company: About/Blog/Contact, Legal: `[Privacy]`/`[Terms]` placeholders, since they have none). YC · Innovation Fund of Montenegro · Katapult Accelerator as a "Supported by" text line. © line.

## Type (all available in Figma)
- **Headings:** Space Grotesk, their brand font. Figma only has Light/Regular/Medium/Bold, so use **300 or 400 for headings**, never 600. Tracking -0.02em. Hero 52/1.1, H2 40/1.1, H3 24, stats 56 weight 300.
- **Body:** Geist 400 (their body font) at 17/1.55; UI 15.
- **Code and labels:** Geist Mono.

## Palette
- White and #f6f8f8 surfaces, ink #151517 (their near-black), slate text #55595c.
- **One interactive accent: a deepened cyan #00838a** for buttons and links (their #03d3d7 fails contrast on white). Their bright cyan appears only in the gradient art and the dark metric band.

## Fixes audit items
1 (hero covers both products), 2 and 3 (real customers above the fold, citations labelled honestly), 4 (docs/self-serve secondary CTA, demo copy not voice-only), 5 (metric band), 6 (light-mode contrast, readable mock), 7 (14 sections down to 9, no repetition), 8 (no stock photos, a proper footer).

## Hard rules
- Meta, Microsoft, Adobe and Sony are research citations, NEVER customers or "trusted by".
- Quotes are word for word.
- No pricing; there is none.
- Don't invent certifications.
- The C2PA wording must match their blog (a registration on the Soft Binding Algorithm List).
