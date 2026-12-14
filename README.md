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
(Organization, SoftwareApplication, FAQPage built from `src/content/faq.js`), and writes `dist/sitemap.xml`.
Tags and copy live in `src/seo.js`; the share image is `public/og-image.png` (1200×630).
URLs use `VITE_SITE_URL` (repo variable `SITE_URL`), defaulting to https://loopback-labs.github.io/linezero-landing/.

## Demo form

Submitting the form opens WhatsApp with the clinic's details prefilled, addressed to `VITE_WHATSAPP_NUMBER`
(e.g. `919876543210`; a bare 10-digit Indian number gets `91` prefixed).

## Deploy

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main` (or manually via
"Run workflow"). Set the number under **Settings → Secrets and variables → Actions** as a repository **variable**
named `WHATSAPP_NUMBER`. Pages must use **Source: GitHub Actions**.
