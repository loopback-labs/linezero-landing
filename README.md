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

## Demo form

Submitting the form opens WhatsApp with the clinic's details prefilled, addressed to `VITE_WHATSAPP_NUMBER`
(e.g. `919876543210`; a bare 10-digit Indian number gets `91` prefixed).

## Deploy

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main` (or manually via
"Run workflow"). Set the number under **Settings → Secrets and variables → Actions** as a repository **variable**
named `WHATSAPP_NUMBER`. Pages must use **Source: GitHub Actions**.
