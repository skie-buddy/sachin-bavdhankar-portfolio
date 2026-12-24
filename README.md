# Sachin Bavdhankar — Personal Professional Portfolio & Bilingual Resume Platform

Premium bilingual (English / 日本語) portfolio for **Sachin Bavdhankar**, AI & Business
Transformation Professional, Shizuoka, Japan. Static site — no build step, no backend,
no API keys, no external AI service.

Live (after publish): https://skie-buddy.github.io/sachin-bavdhankar-portfolio/

## What's inside
- Hero with SB initial avatar (replace with a real photo later), 4 focus areas
- About journey timeline, experience (Shizutetsu as one connected group role;
  Accenture periods separate), 7 expandable project case studies with original
  architecture diagrams (no fake screenshots)
- Helpy dedicated section — independent, unpaid, free; live links editable
- Education (UIUC Gies iMSM **in progress**, not an MBA; graduate certificate
  approved/in progress, **not yet awarded**), grouped & filterable certifications
  (historical/retired labelled), Gies Ambassador, book, grouped skills (no invented levels)
- **Resume generator**: English Professional Resume, English Detailed CV,
  日本語 職務経歴書, 履歴書 (personal fields entered by Sachin, never stored/sent).
  Target-job tailoring, emphasis, length, optional job-description prioritisation,
  include/exclude toggles, editable preview, PDF via print dialog (selectable text,
  Japanese fonts, clean margins), Word (.doc) download. Template-based — no AI
  service is connected and nothing typed leaves the browser.

## How to edit my profile
Everything reads from **one file: `assets/profile.js`** — the website and every
generated resume, both languages. Edit text there (each field has `en` and `ja`).
Fields marked `[EDITABLE …]` are placeholders: measurable impact, Accenture India
details, EF SET score, iMSM start date, ambassador activities, Helpy screenshots/
testimonials (only with permission). Never invent metrics or testimonials.

## How to update project screenshots and links
Project cards use original architecture diagrams (`arch` arrays in `profile.js`).
To add real screenshots later, place images in `assets/` and reference them in the
project entry. Helpy links live in `PROFILE.helpy.links` in `assets/profile.js`.

## How to use the resume generator
Open the site → **Resume** section → choose language, type, target job, emphasis,
length → **Generate** → click preview text to edit → **Download PDF** (print dialog →
"Save as PDF"), **Word (.doc)**, or **Print**. For 履歴書, fill date of birth /
address / phone / photo yourself — they stay on your device only.

## Deploy
GitHub Pages, repo `skie-buddy/sachin-bavdhankar-portfolio`, branch `main`, root `/`.
Upload: `index.html`, `og.svg`, `README.md`, `assets/profile.js`, `assets/resume.js`,
`assets/app.js`, `assets/style.css`. No build step.

## Files
- `index.html` — page structure + SEO/Open Graph metadata
- `assets/profile.js` — **central editable profile data (single source of truth)**
- `assets/resume.js` — template-based resume generation (4 formats)
- `assets/app.js` — bilingual rendering, filters, form wiring
- `assets/style.css` — navy/copper design, responsive, print stylesheet
- `og.svg` — social sharing artwork
