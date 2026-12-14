# ACI — Alliance Creative International

Static site (HTML/CSS/JS, no build step). Arabic, RTL.

- `index.html`: the whole page
- `assets/css/style.css`: design tokens at the top (colours, fonts, spacing)
- `assets/js/main.js`: menu, services preview, lightbox, project-brief form
- `assets/img/`: photos taken from the company profile PDF (WebP), logo in two colours

Run locally: `python3 -m http.server` inside this folder, then open http://localhost:8000

The contact form opens an email draft to info@aci-event.sa (no server needed).
Deploy: upload the folder as-is to any static host (GitHub Pages, Hostinger, Netlify).
