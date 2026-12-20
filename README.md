# Arvind Kumar — Personal Branding Website

An accessible, responsive, single-page static portfolio with your supplied professional photo, detailed technical project profiles, career history, recognition, education, and downloadable PDF documents.

## Deploy to GitHub + Vercel

1. Extract the ZIP. Upload **all the files directly to the root** of a GitHub repository. Do not upload the ZIP itself or create a containing folder.
2. In Vercel, select Add New > Project and import that repository.
3. Choose the **Other** framework preset. Keep Root Directory at the repository root and leave Build Command empty. If an output directory is required, specify `.`.
4. Deploy. Subsequent GitHub commits trigger new deployments.

There is no package.json, no build process, no API, no backend, and no external runtime dependencies.

## Files — all in the root

- index.html — website content and all project profiles
- styles.css — responsive layout and style
- script.js — mobile menu, filters, contact link copying and project navigation
- profile-photo.webp — supplied professional photo
- favicon.svg — personal initials icon
- Arvind-Kumar-Public-CV.pdf — public-facing CV, with private personal details removed
- Arvind-Kumar-Cover-Page.pdf — one-page recruiter profile and CV cover sheet
- Arvind-Kumar-Cover-Letter.pdf — general-purpose cover letter
- vercel.json — static deployment URL settings
- README.md — instructions

## Local preview

Open index.html, or run `python -m http.server 8000` from the folder and browse to http://localhost:8000. The project filters, disclosure panels, and downloads work without a backend.

## Update the site

- Text, experience and project briefs: edit index.html.
- Colors and layout: edit styles.css.
- Photo: replace profile-photo.webp with your own photo, keeping the same filename.
- CV, cover sheet and cover letter: replace the relevant PDF with the same filename.
- The LinkedIn URL appears in index.html and script.js.
- For social-sharing preview on your final domain, update the og:image metadata in index.html to a fully qualified URL to profile-photo.webp.

**Privacy:** the CV provided in the ZIP is a reformatted public version derived from the supplied CV, supplemented by the supplied LinkedIn details and the earlier TCE-format CV. It excludes DOB, family details, residential address, phone and email. If you want to publish your original CV, replace Arvind-Kumar-Public-CV.pdf with your chosen version only after reviewing what personal information it discloses. Everything uploaded to Vercel is publicly accessible.

**Review:** confirm employer/role dates, technical scope and qualifications before publishing. The career timeline uses the separate McNally employment periods in the supplied LinkedIn profile; the uploaded CV groups these periods. No confidential project documents are included. Sector filters can overlap (e.g., refinery water systems are both water and refinery projects).
