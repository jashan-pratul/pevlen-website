# PEVLEN — Official Company Website

Official multi-page website of **PEVLEN**, an independent software company building useful, thoughtfully designed and reliable digital products (including **Kestlo** and **ReproPack**).

---

## Architecture & Visual Identity

- **Stack:** Vite + React 19 + TypeScript (strict mode) + static multi-page pre-rendering (`scripts/prerender.mjs`) + Vitest.
- **Self-Hosted Assets:** Local `Instrument Sans` and `IBM Plex Mono` (`@fontsource`) WOFF2 bundles, vectorized two-part PEVLEN emblem and wordmark, supplied brandplates in `public/`, and authentic product screenshots/icons in `public/products/`.
- **Design System (`src/styles/tokens.css`):**
  - **Deep Black & Silver-White Default (`data-theme="dark"`):** Deep black canvas (`#04060A`), deep charcoal surfaces (`#090C12` / `#0D121A`), silver-white primary typography (`#F4F7FB`), muted silver-grey secondary copy (`#AEB8C9`), and restrained electric-blue illumination (`#5C9DFF`).
  - **Silver-White Light Appearance (`data-theme="light"`):** Cool ice-silver canvas (`#F4F6FA`), crisp white surfaces (`#FFFFFF`), deep ink typography (`#090C12`), and electric-blue focus/signal accents (`#1856C9`).
  - **Accessibility:** WCAG 2.2 AA contrast verified in `tests/design-system.test.ts` (`>= 4.5:1` text contrast, `>= 3.0:1` control borders and focus indicators).
- **Centralized Configuration (`src/config/company.ts`):**
  - `COMPANY.contact.email`: Set to `null` until a verified `@pevlen.com` company mailbox is live (never publish personal addresses).
  - `COMPANY.verifiedCanonicalBase`: Set to `null` until `pevlen.com` DNS and HTTPS hosting are live and verified; set to `'https://pevlen.com'` once active to emit `<link rel="canonical">` and `og:url` metadata automatically.

---

## Brand & Product Assets Used

- `public/PEVLEN Over Earth’s Glowing Horizon.png` — Full-width signature cosmic homepage hero visual.
- `public/Glossy Silver Abstract P Logo.png` — Standalone two-part silver `P` emblem sculpture on the homepage Company Philosophy section.
- `public/Glossy PEVLEN Silver Emblem.png` — Horizontal dark-mode brandplate on the Company (`/about`) page.
- `public/PEVLEN Logo on Minimalist Gradient.png` — Horizontal light-mode brandplate on the Company (`/about`) page.
- `public/favicon.svg` & `public/og-card.svg` — Traced two-part PEVLEN emblem browser icon and Open Graph social preview card.
- `public/products/kestlo-tools-dark.png`, `kestlo-presets-dark.png`, `kestlo-privacy-dark.png` — Authentic Kestlo Android application screenshots.
- `public/products/repropack-logo.png`, `repropack-icon-128.png` — Official ReproPack icon assets.

---

## Routes Generated at Build Time

`npm run build` pre-renders static HTML (`dist/<route>/index.html` and `dist/<route>.html`) for every route:

| Route | Static Output | Purpose |
| :--- | :--- | :--- |
| `/` | `dist/index.html` | Cinematic Earth-horizon hero, editorial Kestlo & ReproPack showcases, portfolio horizon, technology ledger, and company philosophy |
| `/products` | `dist/products/index.html` | Filterable product portfolio directory with interactive Kestlo & ReproPack showcases |
| `/products/kestlo` | `dist/products/kestlo/index.html` | Kestlo Android utility showcase, interactive workflow pipeline inspector, and operating boundaries |
| `/products/repropack` | `dist/products/repropack/index.html` | ReproPack Chromium MV3 diagnostics showcase and interactive pre-storage redaction preview |
| `/about` | `dist/about/index.html` | Company story, horizontal brandplate, operating principles, and company profile |
| `/contact` | `dist/contact/index.html` | Company communication guidelines and accessible client-side inquiry brief composer |
| `/privacy` | `dist/privacy/index.html` | PEVLEN website privacy policy and product privacy disclosures |
| `/privacy/kestlo` | `dist/privacy/kestlo/index.html` | Source-verified Kestlo (`com.pevlen.kestlo`) Android privacy policy |
| `/terms` | `dist/terms/index.html` | PEVLEN Terms of Service |
| `/404` | `dist/404.html` | Static 404 fallback page |

---

## Verification Commands

```bash
npm run typecheck
npm run test
npm run build
npm run preview
```

---

## Deploying to GitHub Pages

1. Commit the working tree and push `main` to your official PEVLEN GitHub repository remote.
2. In GitHub repository **Settings → Pages → Build and deployment**, select **GitHub Actions** as the deployment source (`.github/workflows/deploy.yml`).
3. Configure DNS records for `pevlen.com` (`public/CNAME`) at your domain registrar (`A` records `185.199.108.153`–`185.199.111.153` and `AAAA` records `2606:50c0:8000::153`–`2606:50c0:8003::153`), enable **Enforce HTTPS**, and then set `verifiedCanonicalBase: 'https://pevlen.com'` (and `contact.email` once provisioned) in `src/config/company.ts`.
