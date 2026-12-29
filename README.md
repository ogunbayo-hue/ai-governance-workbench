# AI Governance Workbench & Portfolio

An offline-first, zero-dependency web application and portfolio repository for learning AI governance, applying **NIST AI RMF 1.0 / SI RMF 2.0 Draft**, **EU AI Act**, and **ISO/IEC 42001**, and generating downloadable governance work products.

## What's Inside

1. **Offline Workbench (`index.html`)** — Open directly in any browser (no server or internet required) or host via GitHub Pages.
2. **10-Day Skill Sprint Tracker** — Structured daily checklist with local progress persistence.
3. **NIST AI RMF 1.0 → 2.0 Draft Crosswalk & Maturity Blueprint** — Practical guide to moving from ad-hoc AI use to a mature, auditable governance program.
4. **Industry & Regulation Breakdowns** — HR/Recruiting, Healthcare, Financial Services, and B2B SaaS.
5. **5 Interactive Work Product Studios** (pre-loaded with realistic hypothetical examples + 1-click `.md` / `.csv` export):
   - AI Risk Assessment (*TalentFlow HR* example)
   - AI Governance Charter (*Northstar FinTech* example)
   - EU AI Act Compliance Checklist (High-Risk, Limited-Risk, GPAI)
   - AI Failure Case Analyzer (Amazon Hiring, Optum Healthcare, Air Canada Chatbot)
   - Risk, Control Mapping, Efficacy Testing & Acceptance Register
6. **Nonprofit Volunteering & Career Playbook** — 2-week pro-bono starter engagement plan and outreach template.

## Quick Start (Offline)

1. Download or clone this repository.
2. Double-click `index.html` to open it in your browser.
3. Edit any work product, click **Export Markdown (.md)**, and save your exported files into `portfolio-work-products/`.

## Hosting on GitHub Pages or Netlify (Offline-Capable PWA)

Once deployed over HTTPS (or served locally via `npm start`), the included service worker (`sw.js`) and web manifest (`manifest.webmanifest`) cache the workbench for full offline use.

### GitHub Pages
1. Push this repository to GitHub (`.nojekyll` and `404.html` are preconfigured).
2. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `/root`)**.
3. Share your live workbench and `portfolio-work-products/` links on LinkedIn and your resume.

### Netlify
1. Connect the repository to Netlify or drag-and-drop the folder (`netlify.toml` is preconfigured with `publish = "."` and security/cache headers).
