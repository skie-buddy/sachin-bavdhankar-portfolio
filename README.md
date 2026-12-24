# Sachin Bavdhankar — Professional Portfolio & Bilingual Resume Platform

Premium editorial bilingual (English / 日本語) portfolio for **Sachin Bavdhankar**,
AI & Business Transformation Professional, Shizuoka, Japan. Static site — no build
step, no backend, no API keys, no external AI service.

Live: https://skie-buddy.github.io/sachin-bavdhankar-portfolio/

## Structure
Nav: Home · About · Experience · Helpy · Education · Credentials · Resume · Contact

- Hero with Sachin's real professional photo (`assets/photo.png`, 800×800 — replace
  that file to update the portrait; no face alteration), concise introduction,
  4 focus areas, location / organisation / education / previous company.
- **Experience is the single home for employment achievements.** Shizutetsu work
  (Kintone/UiPath/Kiro, multi-agent AI, AWS, POCs/dashboards, food-loss workflow,
  executive presentations) appears only under Shizutetsu employment as one-line
  bullets — never as standalone personal projects. Includes the prefectural
  foreign-talent event representation (SBS TV) with LinkedIn coverage link.
  Accenture shows Associate → Analyst progression plus System Development Analyst
  period, with SAP MM functional support bullets (no ABAP coding claim, no clients).
- **Independent Initiatives = Helpy only** — independent, unpaid, free of charge.
- Education (UIUC Gies iMSM in progress, not an MBA; certificate not yet awarded),
  Gies Ambassador, book; Credentials = grouped/filterable certifications + skills.
- **Resume generator**: English Resume, English Detailed CV, 職務経歴書, 履歴書.
  Updated data (SAP MM, foreign-talent event) flows from the same central profile.
  Editable preview, PDF via print dialog, Word (.doc). Template-based, nothing
  typed leaves the browser; 履歴書 personal fields are entered by Sachin only.

## Edit profile
One file: `assets/profile.js` (en/ja pairs) powers site + all resumes.
`[EDITABLE …]` placeholders remain for verified metrics, EF SET score, iMSM start
date, ambassador activities, Helpy screenshots/testimonials (permission only).

## Deploy
GitHub Pages, repo `skie-buddy/sachin-bavdhankar-portfolio`, `main`, root `/`.
Upload `index.html`, `README.md`, `og.svg`, `assets/{profile,resume,app}.js`,
`assets/style.css`, `assets/photo.png`.
