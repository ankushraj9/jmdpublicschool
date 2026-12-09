# J M D Public School — GitHub Pages Website

Static multi-page website built with HTML5, CSS3 and vanilla JavaScript.

## Local preview
Open `index.html`, or run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a GitHub repository, e.g. `jmd-public-school`.
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.

## Before publishing
- Replace the temporary monogram in `assets/images/logo.svg` with the official school logo.
- Replace Unsplash sample images with actual school-approved photographs.
- Supply verified address, phone, email, office hours, map embed and WhatsApp contact number.
- Verify all curriculum, admission, fee, results, staff, holiday and mandatory disclosure information.
- Upload official PDFs to `assets/documents/` and add real links in `downloads.html`.
- Have the privacy policy and terms reviewed and approved.
- Forms and portals are front-end demonstrations only. Forms do not transmit/store submissions; login pages do not authenticate users. A secure backend, database and access controls are required for real use.
- Do not publish student personal information or unapproved student photos.

## Structure
- Individual HTML files for each section.
- `assets/css/style.css` and `responsive.css`
- `assets/js/main.js`, `forms.js`, `gallery.js`
- `assets/images/logo.svg` temporary editable monogram
