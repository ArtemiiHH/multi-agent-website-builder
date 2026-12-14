# aucert.ai: landing page audit

Ordered by likely impact on conversion. Evidence comes from `shots/before.png`, the rendered DOM and `pages/`.

1. **Six competing conversion paths, two forms stacked at the end.** The header says "Book time with the founders", the hero says "Get your first scan on us" / "See a sample scan", mid-page there is "Open the ROI calculator", and the bottom has a Cal.com embed, a "Request a demo" email+company form, and then a separate "Get my scan" form. A visitor cannot tell which one is the real next step.

2. **The best proof is hidden behind a secondary button.** `/sample-scan/` is a real report on the Wikipedia Android app (37 screens checked, 36 confirmed issues, 21-minute scan, 14 WCAG 2.2 breaks, a fix plan and a 13-page PDF). The homepage shows none of these numbers or screens. It is only the outline button "See a sample scan", and the page is not in the sitemap.

3. **The hero sells a category and a pun, not an outcome.** The H1 "Autonomous testing for mobile apps." is followed by "(Au)tomated (Cert)ification", so prime space goes to name etymology. The sharper promise sits only in the meta title ("Mobile app verification for every build") and in "evidence-backed verdicts before release". The hero visual is a blurred grey grid of blank cards that shows no app, finding or verdict.

4. **No customer proof, and the employer strip can be misread.** There are no testimonials, customer logos or usage numbers anywhere. The only logo row is faint grey, small, and says "Built by founders who shipped mobile at WhatsApp, Meta, Flipkart, PhonePe, PayPal, Multiplier". YC backing is a 12px line under the CTAs. The strong founder facts ("first commit to 500M+ users" at PhonePe, "a US patent for the exact QA problem") are only on `/team/`.

5. **Large dead zones make the page feel unfinished.** In `before.png` there is about 1,000px of blank space between the ROI block and "Book a demo", because the founders section only appears after scroll-reveal. The Cal.com embed then shows a mostly empty "Loading the calendar…" area about 650px tall. The full page is 7,466px for a fairly small amount of copy.

6. **The first section after the hero is a cast list, not a value story.** "A bench of experts." shows 10 cartoon portraits with names and short lines (Sage "runs the bench for you", Pax "knows every Play rule"). A visitor has to learn the names before learning what Aucert catches. Two portraits are "Coming soon", and one reads "CIPHER / NAME REDACTED".

7. **The differentiators are bare claims with no support.** "What makes Aucert different." is four one-word headlines with lines of 4 to 9 words ("Day one. Nothing to write. Nothing to set up.") set in wide empty rows. There is no comparison with scripted testing (Appium, Maestro) or manual QA, and no proof for "Judgment, not scripts."

8. **The big ROI number is illustrative, but it reads as a result.** "$934,615 Annual value recovered" and "450 / yr Engineering days reclaimed" are set in large green type. The caveat "Illustrative only" is small grey text below them. Engineering leaders, a stated audience, are likely to discount the whole page if a sample number looks like a claim.
