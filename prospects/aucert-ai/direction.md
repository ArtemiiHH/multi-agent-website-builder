# Aucert: direction "Every build, verified"

**Reference brief:** `references/mobbin.com.md`. Its patterns:
- a calm, monochrome page frame where only the product brings colour;
- small rounded image tiles placed inline between the words of the H1;
- every visual sits in a grey rounded frame, with no drop shadows;
- large two-tone statement paragraphs;
- 160px section rhythm;
- a final CTA block that lifts off a dark footer.

Why it fits: Aucert's product is the proof (agent portraits, status reports, a real sample scan). Mobbin's "the product UI is the proof" structure turns their cast of agents and sample-scan numbers into the story, instead of a cast list.

**Content sources:**
- `content.json`, `audit.md`, `pages/home.txt`, `team.txt`, `sample-scan.txt` (+ `sample-scan.png`), `tour-preview.txt`, `roi.txt`.
- All of it is their own copy.

**Assets:**
- `assets/logo-mark.png`.
- The seven agent portraits `assets/agent-*.png`: Sage, Genie, Iris, Vera, Pax, Ash, Dax.
- `assets/team-vivek.png`, `assets/team-rajesh.jpg`, `assets/og-card.jpg`.

## Layout plan (1440 wide, content column about 1045px, 160px section padding)
1. **Nav.** White, with a hairline under it.
   - Left: logo mark + "aucert.ai" (".ai" in green).
   - Centre: Product · Sample scan · ROI · Team.
   - Right: ONE primary button "Get your first scan →" (green pill).
2. **Hero.**
   - A small pill above the H1: "Backed by Y Combinator · Just launched".
   - **H1, centred, 80px, weight 600, with portrait tiles inline:** "Every build, checked by [tile: Iris] experts [tile: Genie][tile: Pax] before it ships."
     - It is built from their meta title ("Mobile app verification for every build") and "evidence-backed verdicts before release".
     - The tiles are 64px rounded-square portraits sitting in the text line. Build them as inline-flex items with the words, wrapping naturally, so they import cleanly.
   - Sub, grey: "Aucert agents explore your app, test critical flows, and explain every result. For mobile-first teams shipping high-consequence apps."
   - Buttons: "Get your first scan →" (primary) and "See a sample scan" (secondary).
   - Below, a wide grey-framed (40px radius) product panel: a recreation of their **status report** card, built in HTML.
     - Header: "Status report · RC v2.14.0", "GATE: BLOCKED".
     - A results row: 73 passed / 2 failed / 5 skipped, plus the suite table.
     - The finding "The 'T&C' acceptance button is rendered off-screen. Compliance blocker." with "Override with reason / Hold the release".
     - This is their own product UI copy. Tag it "Illustrative".
3. **Proof strip: the sample scan.** A two-tone statement:
   - "**We pointed Aucert at the Wikipedia Android app.** 37 screens, 21 minutes, 36 confirmed issues: 14 break WCAG 2.2."
   - Then 4 stat tiles in grey frames: 37 screens checked · 36 confirmed issues · 21 min automated scan · 14 WCAG 2.2 breaks.
   - Link: "Read the sample report →".
   - Caption in mono, small: "ILLUSTRATIVE PREVIEW · ONE BUILD, SCANNED 22 OCT 2026 · NOT A FULL AUDIT". Wikipedia is NOT a customer. Phrase it as a sample they ran, as their page does.
4. **How it works: "Three steps. Every build."** Three alternating rows, each with copy on one side and a grey-framed UI vignette on the other (their real copy and UI text):
   - 01 It learns your product: the Iris activity feed.
   - 02 It learns your standards: the expectations list with AGENT / POLICY / HUMAN sources.
   - 03 It holds every build to them: a verdict + evidence card.
5. **The bench.** "Seven experts live today. Each checks every build through its own lens."
   - A clean 7-up grid of portrait tiles (rounded 24px, name in mono caps, role, one-liner from their copy).
   - Then a smaller row: "Coming soon: Product (Ember), Security" and "+ Create your own expert".
   - "Runs on Android · iOS · Kotlin Multiplatform · React Native" as a quiet text row.
6. **Why Aucert.** A large two-tone statement paragraph, mobbin style, built only from their four claims: "**Autonomous.** We do the work, not a tool you run. **Expert.** Judgment, not scripts. **Day one.** Nothing to write, nothing to set up. **Everywhere.** One standard for every agent, every teammate, the whole SDLC." Black and grey alternate per sentence.
7. **For your whole team.** Three grey-framed cards: Developers / Engineering leaders / QA & quality (their copy).
8. **Founders.** "Built by people who shipped mobile at scale."
   - Two cards with headshots: Vivek Soneja (CEO: WhatsApp/Meta, founding architect at PhonePe, "first commit to 500M+ users", Flipkart's original app team) and Rajesh Kumar (CTO: a decade at PayPal, Multiplier payroll across 80+ countries, a US patent on the QA problem).
   - Then a muted text row: "Previously at WhatsApp · Meta · Flipkart · PhonePe · PayPal · Multiplier", clearly labelled as the founders' former employers. Text only, no logos.
9. **ROI teaser (small).** "What verification is costing you." Sub: their copy. One button: "Open the ROI calculator". Do NOT show the $934,615 or 450 numbers big. If shown at all, put them small and labelled "Worked example · illustrative".
10. **Final CTA.** A rounded-bottom white block lifting off the dark footer.
    - "Get your first scan on us." Sub: "Point Aucert at your app. Get verdicts and evidence on every build."
    - ONE primary button, plus a quiet text link "or book time with the founders".
11. **Footer (dark #090b0c).** Logo, links, "Backed by Y Combinator", "© Aucert Inc."

## Type
- **Headings and UI:** Inter (their brand font). Headings 600, -0.02em: H1 80/1.0, H2 44/1.1, final CTA 60/1.0.
- **Body:** 16/1.5 (lead 20).
- **Labels:** IBM Plex Mono 12px uppercase, written in caps in the text itself (their eyebrow habit).
- **Don't** use Momo Trust Display except, optionally, for the "aucert.ai" wordmark, and check that Figma has it; if not, use Inter 700.

## Palette
- Monochrome frame: ink #090b0c, muted #46565a, surface #f9fbfb, frame grey about #f1f3f3, white.
- **Green only for action and status:** #00782e primary button and links; #007026 accents; #00c950 only on dark.
- Red/amber only inside UI mocks for failed/blocked states.
- The portraits are the only full colour.

## Fixes audit items
1 (one CTA path), 2 (sample scan leads), 3 (outcome hero with a real product UI, no pun), 4 (founder proof surfaced, employers clearly labelled), 5 (dense, no dead zones), 6 (value before cast), 7 (claims supported by the UI), 8 (ROI de-emphasised and labelled).

## Hard rules
- No customer logos, testimonials or usage numbers; none exist. A testimonial slot is optional and must be `[Customer quote]`.
- Wikipedia is a sample-scan subject, never a customer.
- The ROI numbers are illustrative.
- Legal and security pages are drafts: don't claim certifications (SOC 2 etc.).
