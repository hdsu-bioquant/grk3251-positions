# RTG 3251 "From Omics to Mechanisms" – recruitment website

Static site (HTML/CSS/JS, no build step, no dependencies) for GitHub Pages.

* **Overview** tab – the RTG, the triplet concept, the five projects, training programme, selection, spokespersons
* **P1–P5** tabs – project summary, the three PIs, the three PhD positions (experimental / data analysis / modeling)
* **How to apply** tab – position selection (several possible), required documents, privacy acknowledgement, then a pre-filled e-mail to the central application address
* `impressum.html`, `datenschutz.html` – legal templates (German + English)

All content and settings are in **`assets/data.js`**.

## 1. Applications by e-mail

All applications go to `jobs.grimmlab@bioquant.uni-heidelberg.de` (`applicationEmail` in `assets/data.js`; the address also appears in `index.html` and `datenschutz.html`). Applicants tick one or more positions; the codes are written into the subject line (`Application RTG 3251: P1-DAT, P3-MOD`), which can be used for mail filters. The attachment has to be added by the applicant. Before going live: check the mailbox exists, accepts attachments of about 10 MB, and is readable only by the people who need it.

## Design

* Follows Heidelberg University's corporate design as far as published: house red `#C61826`, sand `#F4F1EA`, Arial as web font, university logo position top right with the group name to its left, burger menu top left, horizontal navigation, contact flag, full footer navigation.
* Role colours from the RTG logo: experimental green `#72B647`, data analysis blue `#2E7CA2`, modeling grey `#404A4C`.
* **University logo:** the top right currently holds the name as text. Get the official file (or a combined logo) from corporatedesign@rektorat.uni-heidelberg.de, save it as `assets/img/uni-logo.svg` and replace `<span class="uni-name">…</span>` with `<img src="assets/img/uni-logo.svg" alt="Universität Heidelberg" height="56">` in the three HTML files.
* Images used by the site are in `assets/img/`. `_backup_v1/` holds the previous version (excluded from git).

## 2. Publish on GitHub Pages

```bash
cd grk-website
git init -b main
git add . && git commit -m "RTG 3251 recruitment site"
# create an empty repo on GitHub (e.g. grk3251-positions), then:
git remote add origin git@github.com:<account>/grk3251-positions.git
git push -u origin main
```

On GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/ (root)`**, and tick **Enforce HTTPS**. The site is then at `https://<account>.github.io/grk3251-positions/`. The `.nojekyll` file is already included.

A repository under a university or BioQuant GitHub organisation, or a custom domain such as `grk3251.bioquant.uni-heidelberg.de` (CNAME to GitHub Pages), looks more official than a personal account.

## 3. Security and GDPR – what is built in, and what you must do

Built in:

* No cookies, no local storage, no analytics, no external fonts/scripts/CDNs/maps. Every resource is self-hosted.
* Strict Content-Security-Policy via `<meta>` (scripts/styles from `'self'` only, `connect-src 'none'`, no forms, no frames) and `Referrer-Policy: no-referrer`.
* The page never receives applicant data: applications are sent from the applicant's own e-mail program.
* All text is inserted with `textContent` (no HTML injection).
* Data minimisation: the application asks for no photo, date of birth, marital status or sensitive data.
* Privacy notice in German and English (controller, purposes, legal bases, recipients incl. partner institutions, retention, rights, supervisory authority).

You must do before going live:

1. **Have the university data protection officer review `datenschutz.html` and `impressum.html`.** Fill the highlighted `[…]` fields: DPO contact, RTG e-mail, retention period (6 months is a common choice, to be confirmed), Rector name, VAT ID, date.
2. **GitHub Pages is hosted by GitHub/Microsoft in the US.** Only IP/connection data is processed there, which is why the notice covers it (DPF / SCCs – confirm the current certification). If the DPO objects, host the same files on a university web server instead; nothing needs to change.
3. **Joint selection committee**: PIs at DKFZ, MPI Marburg and FAU Erlangen-Nürnberg will see applications. Check whether a joint-controller or data-sharing agreement is needed.
4. Delete applications after the retention period; applicants may ask for earlier deletion.
5. GitHub Pages cannot set HTTP security headers (HSTS is on for github.io; CSP is via meta tag). A university server could set them properly if you prefer.

## 4. Things to confirm in `assets/data.js`

* `applicationEmail` – the central address for all applications.
* `deadline` / `deadlineISO` – shows on every position; if `deadlineISO` is set, Apply buttons close automatically after that day.
* `starts` – experimental and data-analysis positions 2027, modeling positions 2028, following the funding plan in the proposal (Table 7). Adjust to the actual advert.
* Position texts are condensed from the proposal's work programme; the official job advert (e.g. salary TV-L E13, 65 %) takes precedence – the site deliberately states no salary.
* PI descriptions use only what the proposal states (titles, research areas); add photos or personal pages if wanted.

## 5. Local preview

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```
