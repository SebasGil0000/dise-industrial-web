# Site Audit — `diseindustrial.com` (2026-12-21)

Extracted from live pages (`index.html`, `laboratorio.html`, `consultoria-stps.html`, `capacitacion.html`, `/dise-contacto.js`) prior to Stage 1 Astro + Tailwind redesign.

## Contact & Technical Integrations

- **Phone / WhatsApp**: `+52 722 722 2581` (`https://wa.me/527227222581`)
- **Email**: `atencionaclientes@diseindustrial.com`
- **Existing GTM Container**: `GTM-NCRSMMZW` (kept configurable/off by default until Google Ads/GTM phase starts)
- **Existing Form Backend**: `/contacto.php`
  - `GET /contacto.php` (`credentials: 'same-origin'`, `cache: 'no-store'`) → `{ token }`
  - `POST /contacto.php` with header `X-DISE-Token: <token>` and JSON `{ name, email, service, location, details, website, page }` → `{ ok: true, status: 'smtp_accepted' }`
- **Existing DataLayer Events**: `contact_intent` (`whatsapp` / `phone` / `email`), `lead_smtp_accepted`, `catalog_open` (never send PII).

## Active Services (EPP Removed)

1. **Laboratorio Industrial** (`/laboratorio`, legacy `laboratorio.html`) — 28 studies
2. **Consultoría STPS** (`/consultoria-stps`, legacy `consultoria-stps.html`) — Toluca, Lerma, Metepec, Tenango del Valle, Santiago Tianguistenco, Atlacomulco
3. **Gestión Ambiental** (`/gestion-ambiental`)
4. **Capacitación** (`/capacitacion`, legacy `capacitacion.html`) — 36 courses in 6 areas + `catalogos/capacitacion.pdf`
5. **Protección Civil** (`/proteccion-civil`)

> **Removed**: Equipo de Protección Personal (EPP) — `epp.html` and all EPP service/dropdown entries removed per client request.

## Accreditation & Scope Disclosure (Verbatim from Live Site)

> *"Acreditación y alcance: los estudios que requieran un laboratorio acreditado se realizarán sujetos a la acreditación y alcance vigente del laboratorio ejecutor. La inclusión de una norma en este listado no implica que DISE Industrial posea acreditación propia ni garantiza disponibilidad inmediata de cada prueba. Se verifica en la cotización."*

## Laboratory Studies Re-Grouped by Regulatory Authority (28 Total)

- **STPS — Ambiente laboral y seguridad (7)**:
  - `NOM-011-STPS-2001` (Ruido), `NOM-012-STPS-2012` (Radiaciones ionizantes), `NOM-013-STPS-1993` (Radiaciones no ionizantes), `NOM-014-STPS-2000` (Presiones ambientales anormales), `NOM-015-STPS-2001` (Condiciones térmicas), `NOM-024-STPS-2001` (Vibraciones), `NOM-025-STPS-2008` (Iluminación).
- **SEMARNAT — Medio ambiente federal (16)**:
  - Atmósfera: `NOM-043-SEMARNAT-1993`, `NOM-035-SEMARNAT-1993`, `NOM-081-SEMARNAT-1994`, `NOM-085-SEMARNAT-2011`, `Método EPA-18`.
  - Agua: `NOM-001-SEMARNAT-2021`, `NOM-002-SEMARNAT-1996`, `NOM-003-SEMARNAT-1997`.
  - Residuos: `NOM-052-SEMARNAT-2005`, `NOM-053-SEMARNAT-1993`, `NOM-054-SEMARNAT-1993`, `NOM-087-SEMARNAT-SSA1-2002`, `NOM-133-SEMARNAT-2015`, `NOM-161-SEMARNAT-2011`, `Análisis CRETI`, `Biológico-infeccioso`.
- **CDMX / SEDEMA — Normativa local (4)**:
  - `NADF-004-AMBT-2004 · CDMX`, `NADF-005-AMBT-2006 · CDMX`, `NADF-011-AMBT-2018 · CDMX`, `NADF-015-AGUA-2009 · CDMX`.
- **SSA / Salud (1)**:
  - `NOM-127-SSA1-2021` (Calidad del agua potable).
