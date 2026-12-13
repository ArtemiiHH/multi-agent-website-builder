# aucert.ai: pages beyond the homepage

Researched 2026-12-13. Sources: `/sitemap-index.xml` -> `/sitemap-0.xml`, nav + footer links, `/llms.txt` (the site publishes markdown twins of every page for agents), links inside the homepage HTML, and probing common routes.

| File | Route | Linked from | What it is |
|---|---|---|---|
| `home.txt` | `/` | - | Full rendered homepage text, including the founders section that the `before.png` capture shows blank |
| `team.txt` | `/team/` | Nav, footer | Founders (Vivek Soneja CEO, Rajesh Kumar CTO) with real bios, "Why this team" and the agent bench |
| `roi.txt` | `/roi/` | Nav, footer | Interactive ROI calculator: 8 inputs, defaults, formula. Default output $934,615 / 450 eng days / 9 incidents prevented (illustrative) |
| `contact.txt` | `/contact/` | Footer | Book a demo (Cal.com 25 min), email/company form, "What happens next" 3 steps |
| `sample-scan.txt` + `sample-scan.png` | `/sample-scan/` | Hero "See a sample scan", first-scan form. **Not in sitemap** | Best content on the site: a full sample report of the Wikipedia Android app (37 screens, 36 confirmed issues, 21-min scan, WCAG 2.2 breakdown, fix plan, 13-page PDF). Marked "Illustrative preview · October 2026"; competitor numbers are explicitly placeholders |
| `tour-preview.txt` + `tour-preview.png` | `https://preview.aucert.ai/tour/` | Homepage "Tour" tab (iframe) | 15-step guided click-through of the real product console on "Morrow", a sample shopping app. Shows real product UI (sidebar: Home, Scans, Blueprint, Expectations, Policies, Builds, Issues, Devices, Agents) |
| `console-login.txt` | `https://console.aucert.ai/login` | Not linked | Product sign-in page. Reuses "Autonomous / Expert / Day one" copy; "Day one" here reads "Already trained. Ready to work." |
| `security.txt` | `/security/` | Footer | Security page (AWS us-west-2, RLS tenant isolation, KMS, Secrets Manager vault). Status: **Draft, under review by counsel** |
| `llms-full.txt` | `/llms-full.txt` | Footer "For agents" | Every page's content in one markdown file, incl. full legal text |

Legal pages (`/legal/terms/`, `/privacy/`, `/aup/`, `/dpa/`, `/subprocessors/`) exist, all marked "Draft. Under review by counsel and not yet in force." Full text is in `llms-full.txt`.

## Not found / not public
- `/pricing`, `/about`, `/blog`, `/docs`, `/product`, `/platform`, `/careers`, `/changelog`: all 404. No pricing anywhere on the site.
- `https://preview.aucert.ai/` root is behind Cloudflare Access (login wall). Only `/tour/` is public. It is a staging/preview host, so we cannot tell what else is there.
- No unlinked newer marketing site found. The current site is recent (YC launch, legal docs dated 2026-10-19) and actively maintained.

## Extra facts from their own channels
- Launch video title on their YouTube: "Aucert (YC F26): AI experts that test your mobile app before it ships" (https://youtu.be/pd_mqx7HXNo). The site itself only says "Backed by Y Combinator".
