# RTG 3251 "From Omics to Mechanisms" – recruitment website

Static site (HTML/CSS/JS, no build step, no dependencies) for GitHub Pages.

* **Overview** tab – the RTG, the triplet concept, the five projects, training programme, selection, spokespersons
* **P1–P5** tabs – project summary, the three PIs, the three PhD positions (experimental / data analysis / modeling)
* **How to apply** tab + **Apply dialog** per position – checklist, file-naming rule, privacy acknowledgement, then a link to a heiBOX upload folder
* `impressum.html`, `datenschutz.html` – legal templates (German + English)

All content and settings are in **`assets/data.js`**.

## 1. Set up the 15 heiBOX upload links

Applications are uploaded to Heidelberg's heiBOX (Seafile); nothing is stored on this website.

1. In heiBOX create a library (e.g. `GRK3251-Applications`) with one folder per position: `P1-EXP`, `P1-DAT`, `P1-MOD`, … `P5-MOD` (15 folders).
2. For each folder: **Share → Upload Link** (not "Download Link"). Choose:
   * **Expiration**: the application deadline (+ a few days)
   * **Password**: optional – a password adds little for a public posting; skip it unless you want to give it out in the advert
3. Paste each link into `assets/data.js` at the matching position (`upload: "https://heibox.uni-heidelberg.de/u/d/…/"`). Links must be on `heibox.uni-heidelberg.de`; the site refuses any other host.
4. Applicants can only upload; they cannot see or list other files. Seafile renames duplicates automatically.
5. Restrict **access to the library** to the selection committee only (needs a heiBOX group). Use the library, not individual PIs' personal libraries, so that deletion after the retention period is one action.

Caveats: heiBOX cannot enforce "PDF only" or file size, and sends no receipt to applicants. The site asks for PDFs with a naming pattern (`Lastname_Firstname_P1-DAT_CV.pdf`). Please check with the URZ whether upload-link storage quotas fit ~15 × (many applicants).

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
* The page never receives applicant data: the only outbound action is a link to heiBOX, opened with `noopener noreferrer`. The link is validated against the allowed host.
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

* `contactEmail` – currently the spokesperson's address from the proposal; replace with an RTG office address.
* `deadline` / `deadlineISO` – shows on every position; if `deadlineISO` is set, Apply buttons close automatically after that day.
* `starts` – experimental and data-analysis positions 2027, modeling positions 2028, following the funding plan in the proposal (Table 7). Adjust to the actual advert.
* Position texts are condensed from the proposal's work programme; the official job advert (e.g. salary TV-L E13, 65 %) takes precedence – the site deliberately states no salary.
* PI descriptions use only what the proposal states (titles, research areas); add photos or personal pages if wanted.

## 5. Local preview

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```
