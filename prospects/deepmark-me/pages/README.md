# DeepMark: pages beyond the homepage

Sources checked: `/sitemap.xml` (60 URLs), header/footer links, Angular route table in the JS bundles (`main-*.js`, lazy chunks), common guesses (`/pricing`, `/about`, `/products`, `/demo`, `/v2`, `/new`) and subdomains.

## Findings
- **No unlinked newer site.** `staging.deepmark.me` is public but is the same homepage as production (only difference: a Google Analytics cookie banner that links a Privacy Policy). No redesign appears to be in progress.
- **Routes in the bundle:** `/`, `/company`, `/contact`, `/blog`, `/blog/:slug`, `/docs/vigil/{overview,embedder,detector,status,thread-tuner,c-api,usage-examples}`, `/docs/api/{key-guide,video-watermarking,audio-watermarking,audio-vigil,audio-metis,image-watermarking}`, `/docs/open-source/{phonesim,aware,anni}`. No pricing page (`/pricing` = 404). `/about` 301s to `/company`.
- **Subdomains:** `app.deepmark.me` (client sign-in, "Welcome Back to DeepMark"; the API docs use `app.deepmark.me/client/...`), `blog.deepmark.me` (Wagtail CMS backend for blog images), `ingestion-api.deepmark.me` / `resolution-api.deepmark.me` (C2PA playground, mentioned in a blog post).
- **"Request a Demo"** is a modal, not a page (fields: Name & Surname, Work email, Company name, Industry, use case). `/contact` uses the same copy, which is voice-agent-only ("Want to see caller ID for voice agents on your own calls?").

## Files
| File | What |
|---|---|
| home.txt | Full homepage text, all FAQ answers |
| company.txt | About page: founding story (Montenegro university lab, PhDs Slavko Kovačević CEO, Kosta Pavlović CSO; Igor Đurović Senior Research Advisor), mission, 4 "what we do" pillars, who they serve, "In two years, if it isn't DeepMarked, it won't be trusted." |
| contact.txt | Contact page copy |
| blog.txt | Blog index (page 1, ~21 posts, newest 08.11.2026) |
| docs-vigil-overview.txt | Vigil SDK (C/C++ real-time audio watermark SDK) overview |
| docs-api-key-guide.txt | Client API guide (REST endpoints on app.deepmark.me) |
| docs-api-audio-watermarking.txt | Audio watermarking API doc |
| docs-open-source-anni.txt, docs-open-source-aware.txt | Open-source projects (ANNI audio quality metric, AWARE watermarking) |
| blog-backed-by-y-combinator.txt | YC Fall 2026 batch; Podgorica origin, Belgrade research team |
| blog-ortana-partnership-nab-2026.txt | Partnership with Ortana Media Group (Cubix MAWE) for media workflows |
| blog-vigil-joins-c2pa.txt, blog-joins-c2pa.txt | Vigil on C2PA Soft Binding Algorithm List (me.deepmark.audio.vigil.128); C2PA membership |
| blog-vigil-vs-meta-audioseal.txt | Benchmark: 80 ms streaming chunks, 1.45 ms vs 9.32 ms embedding on L40S (~6.4x) |
| blog-iclr-2025-accepted.txt | Research accepted at ICLR 2025 |
| blog-eeml-2026-awards.txt | Two Best Poster Awards at EEML 2026 |
| blog-sony-ai.txt, blog-adobe-research.txt | Sony AI and Adobe research citing DeepMark |
| blog-international-commission.txt, blog-katapult.txt, blog-pre-seed-funding.txt | Innovation Fund of Montenegro grant (EUR 30k), Katapult Accelerator, $1.2M pre-seed (2025) |

Note: Meta, Microsoft, Adobe and Sony **cite** DeepMark's research; they are not customers. Named customers/partners with quotes: Deepgram, Confident Security, Pencil. Named partner: Ortana Media Group.
