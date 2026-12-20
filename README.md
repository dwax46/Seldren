# SELDREN website (English)

One-page static website built from the SELDREN landing page design (EN draft v2). Plain HTML, CSS and JavaScript. There is no build step, no framework and no third-party request.

## Files

| Path | Contents |
|---|---|
| index.html | The page, including page title, description and link preview tags |
| assets/css/style.css | All styles. The accent color (yellow Seoul lines) is `--acc` near the top |
| assets/js/main.js | Buyer / manufacturer switch and form sending |
| assets/img/ | Logos, dotted world map, link preview image (og-image.png, 1200 x 630) |
| assets/fonts/ | Noto Sans KR, Latin set, self-hosted under the SIL Open Font License (OFL.txt) |
| robots.txt, sitemap.xml | Search engine files |

## Publish

Upload everything in this folder to the web root of the domain and keep the folder structure, so index.html sits at the top level. Any static hosting works, for example Vercel, Netlify, Cloudflare Pages, GitHub Pages or a standard web hosting account.

## Before going live

1. **Connect the forms.** Create a form endpoint (Formspree or any service that accepts a standard form POST) and paste its URL into `FORM_ENDPOINT` at the top of `assets/js/main.js`. Until this is set, the forms send nothing and show an error message.
   - Buyer form fields are inquiry_type, company, equipment, project_location, needed_by, contact and consent.
   - Manufacturer form fields are inquiry_type, company, main_products, target_market, contact and consent.
   - Each form also sends `_subject`, which Formspree uses as the email subject. A hidden `_gotcha` field catches spam bots.
2. **Privacy policy.** The forms collect names and contact details. Publish a privacy policy page and link it from the consent line before launch.
3. **Domain.** The canonical, link preview and sitemap addresses use `https://www.seldren.com/`. If the site runs on a different address, update index.html, robots.txt and sitemap.xml.
4. **Favicon.** Not included yet. Add favicon.ico (and optionally apple-touch-icon.png) to the top level when an icon version of the logo is ready.

## Preview on a computer

Run a local web server in this folder, for example `python3 -m http.server 8000`, and open http://localhost:8000. Double-clicking index.html also works for a quick look.

## Notes

- Animations stop automatically for visitors whose device is set to reduce motion.
- No cookies, analytics or tracking scripts are included. If analytics are added later, mention them in the privacy policy.
- Tested in Chrome at widths from 320 px to 1920 px.
