# DeepMark homepage audit (https://www.deepmark.me/)

Ordered by likely impact on conversion.

1. **Hero sells one of two products.** The H1 "Verified calls for the AI voice era" speaks only to voice-agent authentication, yet the very next section (and the meta description, og:title, FAQ and final CTA) leads with marking AI audio/image/video for EU AI Act Article 50. A compliance buyer landing in December 2026, with Article 50 obligations already applying, sees nothing for them above the fold.

2. **The strongest proof is buried at ~75% scroll, one quote at a time.** Named quotes from Deepgram's CEO, Confident Security's CEO and Pencil sit in a carousel under "Hear from clients who trust us" around y≈7,600px of a 10,760px page. Above the fold the only logos are under "Cited by" (Meta, Microsoft, Adobe).

3. **"Cited by" logos look like customer logos.** Meta/Microsoft/Adobe link to arXiv/IEEE papers but appear in the classic "trusted by" slot. Sharp buyers may read this as padding, and the real customer logos (Deepgram, Confident Security, Pencil) are never shown as a strip.

4. **One CTA, and its copy is voice-only, with no self-serve path.** Every CTA is "Request a Demo", which opens a modal reading "Want to see caller ID for voice agents on your own calls?", even for compliance or media-provenance visitors. There is no "Get API key", "Try the playground" or "Start free trial" in the hero, even though the FAQ says "Yes" to a free trial, `app.deepmark.me` exists and a public C2PA ingestion playground is live.

5. **Hard numbers are hidden in body copy.** "Up to 128 bits", "around 30,000 seconds of audio per second of GPU time on an L40S", "no added latency in streaming mode", "results from a few seconds of audio", the C2PA soft-binding registration, ICLR 2025 and the 6.4x-faster-than-AudioSeal benchmark are all in small paragraph text or only on the blog. None of them appear as a metric band.

6. **Low-contrast, small body text.** Paragraphs are Geist 16px at 60% white on #151517, and the hero phone mockup's key text ("Verified by DeepMark", "Authenticity 100.00%") renders at about 10px. The product moment in the hero is hard to read.

7. **The page is long and repetitive.** There are 14 sections. Company, Security, EU compliant and For developers are four back-to-back alternating image/text blocks with the same layout, and "Your content never leaves your network" repeats the "Deploys in your infrastructure" feature card two sections earlier. Momentum toward the CTA fades.

8. **Use-case carousel and footer leak trust.** The 4th use case ("Compliance & content provenance") is cropped off-screen behind arrows, and its photos are generic desaturated stock. The footer has no Docs link, no product/legal links (no Privacy or Terms) and no contact email. These are gaps for enterprise, bank and healthcare buyers.
