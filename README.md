# LineZero landing page

React + Vite + Tailwind CSS (v3) landing page for LineZero clinics, built from the original desktop and mobile HTML designs. Below 768px it uses
the mobile layout (hamburger menu, stacked cards, floating "Book a demo" button); from 768px up it uses the desktop layout.

## Develop

```sh
npm install
cp .env.example .env.local   # set VITE_WHATSAPP_NUMBER
npm run dev
```

`npm run build` outputs to `dist/`; `npm run preview` serves it.

## SEO

`npm run build` also prerenders the page (`scripts/prerender.mjs`): `dist/index.html` ships the full page HTML,
which React hydrates. The script also injects the canonical URL, Open Graph and Twitter tags, and JSON-LD
(Organization, SoftwareApplication, FAQPage built from `src/content/faq.js`), and writes `dist/sitemap.xml` and `dist/robots.txt`.
Tags and copy live in `src/seo.js`; the share image is `public/og-image.png` (1200×630).
URLs use `VITE_SITE_URL` (repo variable `SITE_URL`), defaulting to `https://linezero.in/`.

## Demo form

Submitting the form opens WhatsApp with the clinic's details prefilled, addressed to `VITE_WHATSAPP_NUMBER`
(e.g. `919876543210`; a bare 10-digit Indian number gets `91` prefixed).

## Deploy

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main` (or manually via
"Run workflow"). Set the number under **Settings → Secrets and variables → Actions** as a repository **variable**
named `WHATSAPP_NUMBER`. Pages must use **Source: GitHub Actions**.

### Custom domain (`linezero.in`)

`public/CNAME` sets `linezero.in` in the built output (`dist/CNAME`). Because this repo deploys via GitHub Actions,
also configure the domain once in GitHub and your DNS provider:

1. Point `linezero.in` DNS to GitHub Pages (`A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; optional `AAAA` records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`), and optionally `www` (`CNAME` → `loopback-labs.github.io`).
2. In GitHub **Settings → Pages → Custom domain**, enter `linezero.in`, save, and enable **Enforce HTTPS** once DNS verifies.
