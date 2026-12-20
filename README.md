# Arvind Kumar — Personal Branding Website

An accessible, responsive, single-page static portfolio with your supplied professional photo, detailed technical project profiles, career history, recognition, education, completed PGDBA business administration curriculum, IIM Lucknow executive programme learning and downloadable PDF documents.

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
- tkil-logo.jpg, lt-construction-logo.png, mcnally-bharat-logo.png, iim-lucknow-logo.png, scdl-logo.jpg — local organization branding images
- Arvind-Kumar-Public-CV.pdf — public-facing CV, with professional contact details
- Arvind-Kumar-Cover-Page.pdf — one-page recruiter profile and CV cover sheet
- Arvind-Kumar-Cover-Letter.pdf — general-purpose cover letter
- vercel.json — static deployment URL settings
- README.md — instructions

## Local preview

Open index.html, or run `python -m http.server 8000` from the folder and browse to http://localhost:8000. The project filters, disclosure panels, and downloads work without a backend.

## IIM Lucknow learning section
The executive programme section contains all ten curriculum topics supplied by Arvind, with career applications for EPC and industrial project leadership. The programme is explicitly marked as ongoing; the learning descriptions are development objectives, not completed certifications or claims of outcomes. The CV, cover page and cover letter reflect the same status.

## Completed PGDBA academic section
The completed Post Graduate Diploma in Business Administration is presented with the four-semester Finance curriculum from the supplied brochure. Symbiosis Centre for Distance Learning (SCDL), two-year programme and completion in 2022 have been confirmed by Arvind. Individual elective selections are not specified. Listed electives are programme options rather than claims of individual completion. The supplied Finance curriculum is used for the learning details; verify individual elective selections and formal specialization against the diploma before publishing. The downloadable professional documents are consistent with the academic section.

## Update the site

- Text, experience and project briefs: edit index.html.
- Colors and layout: edit styles.css.
- Photo: replace profile-photo.webp with your own photo, keeping the same filename.
- CV, cover sheet and cover letter: replace the relevant PDF with the same filename.
- Your personal professional contact details (email, phone and LinkedIn URL) appear in index.html and the downloadable PDF documents. The LinkedIn URL also appears in script.js.
- For social-sharing preview on your final domain, update the og:image metadata in index.html to a fully qualified URL to profile-photo.webp.

**Privacy:** the CV provided in the ZIP is a reformatted public version derived from the supplied CV, supplemented by the supplied LinkedIn and Naukri details and the earlier TCE-format CV. It excludes DOB, family details and residential address. At your request, your phone number, personal email and LinkedIn URL are included on the website and in the downloadable documents. These details will be public on deployment. If you want to publish your original CV, replace Arvind-Kumar-Public-CV.pdf with your chosen version only after reviewing what personal information it discloses. Everything uploaded to Vercel is publicly accessible.

**Review:** confirm employer/role dates, technical scope and qualifications before publishing. The career timeline uses the separate McNally employment periods in the supplied LinkedIn profile; the uploaded CV groups these periods. No confidential project documents are included. Sector filters can overlap (e.g., refinery water systems are both water and refinery projects).

## Organization image sources
The branding images are bundled locally, without changing the original image files. They are included to identify the organizations associated with the personal profile. They do not imply sponsorship or endorsement by any organization. All trademarks belong to their respective owners.

- TKIL Industries — [Economic Times article](https://m.economictimes.com/industry/renewables/tkil-industries-ties-up-with-switzerland-based-sohhytec-plans-green-hydrogen-plant-in-india-next-year/articleshow/124190946.cms) (published TKIL branding image; [image source](https://img.etimg.com/thumb/width-1200%2Cheight-1200%2Cimgsize-18322%2Cresizemode-75%2Cmsid-124190946/industry/renewables/tkil-industries-ties-up-with-switzerland-based-sohhytec-plans-green-hydrogen-plant-in-india-next-year.jpg)).
- L&T Construction — [official website wordmark](https://www.lntecc.com/images/landt-logo.png).
- McNally Bharat Engineering — [official website wordmark](https://mcnallybharat.com/wp-content/themes/mcnally/assets/images/logo.png).
- IIM Lucknow — [official website wordmark](https://www.iiml.ac.in/sites/default/files/logo_1.png).
- Symbiosis Centre for Distance Learning — [official student portal wordmark](https://login.scdl.net/images/logo.jpg).

Before public deployment, review the organizations' applicable logo-use guidelines and the included contact information.

## Naukri profile update
The website includes the supplied project assignment periods, consultants, skills and career focus. The IOCL assignment is shown through March 2026 (end of reported L&T tenure), rather than the stale Naukri Present label; the Mouda dates are explicitly the combined assignment period. The separate McNally periods follow LinkedIn and the Barh/Mouda assignment dates. No salary, expected compensation, exact residential address, caste, family details or DOB are published. No public Naukri profile URL was supplied.

## v6 academic visibility update
The homepage now features dedicated SCDL PGDBA and IIM Lucknow academic cards directly below the employer logos. Both programmes have a direct navigation link, and PGDBA has its own separate, always-visible detailed section before the IIM curriculum. It shows completion in 2022, a two-year duration, four semesters, 82 curriculum credit points, 20 core subjects, six elective options and practical career applications. Individual elective choices remain unconfirmed. The academic emblems are embedded in index.html so they cannot be lost when an image upload is missed; original PNG assets are also included. styles.css and script.js use a v6 cache-busting URL.
- IIM Lucknow emblem: official IIM Lucknow website footer, https://www.iiml.ac.in/themes/awesome_zymphonies_theme/images/foot-logo.png.
- SCDL emblem: original image extracted from the official 2022 Exam Handbook cover, https://login.scdl.net/PDFS/ExamHandbookAY2022.pdf.

To update an existing GitHub/Vercel deployment, replace all files from this ZIP (including index.html and styles.css) at the repository root, commit, and deploy the new commit. Verify the new deployment URL and refresh your browser if it shows the previous layout.
