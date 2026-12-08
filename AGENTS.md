# AGENTS.md

## Stack

- Astro 7 (static output, `@astrojs/vercel` adapter), React 19, TypeScript, Tailwind CSS 3 via PostCSS, Framer Motion, Three.js
- Node ≥22.23.4 (see `.nvmrc`); `ViewTransitions` is now `ClientRouter`
- i18n: `es` default (no prefix), `en` under `/en/` (`src/i18n/`)
- Deployed to Vercel (`vercel.json` uses `npm run build`, output `dist`)

## Commands

```bash
npm run dev        # dev server
npm run build      # production build
npm run preview    # preview build
npm run lint          # eslint .
npm run format        # prettier --write .
npm run format:check  # prettier --check .
npm run typecheck     # tsc --noEmit
npm run audit:prod    # npm audit --omit=dev --audit-level=high
```

Order when in doubt: `lint` (or fix), `typecheck`, `build`. No test script defined.

## Env

Required in `.env` / Vercel: `RESEND_API_KEY`, `CONTACT_EMAIL` (default `gomezukalil@gmail.com`), `PUBLIC_SITE_URL` (e.g. `https://ship-by-kalil.vercel.app`). See `.env.example`. If missing `RESEND_API_KEY`, `/api/contact` returns 500.

## Key paths

- Pages: `src/pages/` (`index.astro`, `en/index.astro`, `cv.astro`, `404.astro`, `api/contact.ts`)
- Layout/components: `src/layouts/Layout.astro`, `src/components/`
- Data/i18n: `src/data/`, `src/i18n/{es,en}.json`, `src/i18n/index.ts`
- API: `src/pages/api/contact.ts` - server (`prerender=false`), in-memory rate limit (3 req/min per IP via `x-forwarded-for`/`x-real-ip`), HTML-escapes fields, validates email/lengths against `src/fixtures/site.fixture.ts`
- Config: `astro.config.mjs` (site from `PUBLIC_SITE_URL`, manualChunks for vendor-motion/icons/three, compressHTML), `tailwind.config.mjs`, `tsconfig.json` (astro strict + react-jsx), `eslint.config.mjs`

## Gotchas

- i18n: route-based locale via `getLocaleFromUrl` (`/en/*` -> en). `Layout` does client-side scroll restore between locales. Prefer updating both `es.json`/`en.json` and components using them.
- Contact: limits synced with `siteFixture.contact.maxLengths`. From address is hardcoded `Portfolio Contact <onboarding@resend.dev>`.
- SEO: canonical/hreflang/OG set in `Layout`. Sitemap via `@astrojs/sitemap` (site comes from env). `public/robots.txt` must match `PUBLIC_SITE_URL`.
- CV: `/cv` is the web CV (old `/CV.pdf` redirects to `/cv` per README). English CV route may differ; check `src/pages/en/` and `src/data/cv.ts`.
- View Transitions: `Layout` cleans up global observers/spotlight on nav (`is:inline` script). Be careful adding persistent singletons/listeners.
- Build perf: manual chunking configured; Three.js is lazy-loaded via `Background3D` with `client:visible`.
- Security: rate limiting is in-memory (per instance) — not shared across Vercel regions/instances.
