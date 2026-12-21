# DISE Industrial — Institutional Website (`diseindustrial.com`)

Static website built with **Astro 5** and **Tailwind CSS v4** for deployment on DISE Industrial's Hostinger hosting (`dist/` → `public_html`).

## Commands

```bash
pnpm install
pnpm dev       # Local dev server (http://localhost:4321)
pnpm test      # Unit tests (catalog integrity, PII-free tracking, /contacto.php contract)
pnpm check     # Astro + TypeScript strict diagnostics
pnpm build     # Static production build into dist/
pnpm preview   # Preview built static site locally
```

## Architecture

- `src/config/site.ts` — Contact channels, navigation, disclaimers, and GTM feature flag (`PUBLIC_ENABLE_GTM=true`, `PUBLIC_GTM_ID=GTM-NCRSMMZW`).
- `src/lib/tracking.ts` — Strictly PII-free `dataLayer` helper for GTM / GA4 / Google Ads events.
- `src/lib/contact.ts` — WhatsApp quote URL builder and Hostinger `/contacto.php` CSRF+JSON client.
- `src/data/` — Real extracted content catalogs (`services.ts`, `laboratory.ts` with 28 studies grouped by regulatory authority, `training.ts` with 36 courses, `stps.ts`).
- `src/layouts/BaseLayout.astro` — Institutional layout with discreet navbar, scroll progress bar, and optional GTM injection.
- `src/layouts/CampaignModuleLayout.astro` — Dedicated low-distraction layout stub for future Stage 1 Google Ads landing modules.
- `public/.htaccess` — 301 redirects from legacy `.html` URLs (`laboratorio.html`, `consultoria-stps.html`, `capacitacion.html`, `epp.html`).

## Notes

- Hostinger deployment and Google Ads activation remain postponed until shared access is granted.
- Commercial proposals and Hostinger backups are intentionally stored outside this Git repository.
