# PORT-010 REMEDIATION REGISTER — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-PORT010-REM-001`  
**Phase:** `PORT-010` (SEO, Accessibility & Performance Audit)  
**Prompt ID:** `PORT-010-001`  
**Date:** 2026-12-21  

---

## 1. Findings & Remediations Table

| Issue ID | Severity | Area / Section | Problem Description | Evidence | Impact | Correction Applied / Proposed | Status | Verification |
|---|---|---|---|---|---|---|---|---|
| `AUD-010-001` | **High** | Technical SEO (`index.html`, `public/`, `LocaleProvider.tsx`) | Missing Open Graph / Twitter social preview tags, branded OG image, `robots.txt`, static `404.html`, Schema.org `Person` JSON-LD, and dynamic bilingual `document.title` / meta description updates. | Pre-audit inspection of `index.html` and `public/` (`favicon.svg` only). | Poor social link previews, incomplete search metadata, and static English `<title>` when browsing in Tamil. | Added OG/Twitter tags, `public/og-preview.svg`, `public/robots.txt`, `public/404.html`, strictly owner-confirmed `Person` JSON-LD, and dynamic EN↔TA `meta.title`/`meta.description` in `LocaleProvider.tsx`. Intentionally omitted unpurchased `canonical`, `sitemap.xml`, and invalid `hreflang`. | **APPLIED & VERIFIED** | `src/test/seo.test.tsx` (`3/3` pass); Lighthouse SEO **`100/100`** (Desktop & Mobile). |
| `AUD-010-002` | **High** | Performance / CLS (`src/sections/Header.tsx`) | Desktop Lighthouse measured `CLS = 0.252` (Performance `87/100`). When `Plus Jakarta Sans` loaded, the `flex-wrap` desktop `<nav><ul>` wrapped onto a second line, increasing header height and shifting `<main id="main-content">` downward. | Lighthouse `13.9.1` Desktop JSON (`layout-shifts`: `main#main-content`, score `0.2520`, cause: `plusjakartasans...woff2`). | Severe visible layout jump on desktop initial paint; failed CWV CLS threshold (`≤ 0.1`). | Locked desktop header row height (`h-[72px]`) and changed desktop nav `<ul>` to `flex-nowrap` with `whitespace-nowrap px-2 gap-0.5` in `src/sections/Header.tsx`. | **APPLIED & VERIFIED** | Re-ran build, `52/52` tests, and Desktop Lighthouse: CLS dropped **`0.252` → `0.001`**; Performance rose **`87` → `100/100`**. |
| `AUD-010-003` | **Medium** | Social SEO (`public/og-preview.svg`, `index.html`) | `og:image` currently points to relative `/og-preview.svg`. Social crawlers (LinkedIn, X, Facebook, WhatsApp) generally require raster `1200×630` PNG and an absolute `https://` origin. | Static inspection of `index.html` & `PEND-011` (domain unpurchased). | Rich social card thumbnails may not render on crawlers that ignore SVG or relative OG URLs. | Keep `/og-preview.svg` cleanly in place now; export `1200×630` `og-preview.png` and set absolute `https://<confirmed-domain>/og-preview.png` once `PEND-011` is resolved in `PORT-011`. | **DEFERRED (`PEND-011`)** | Tracked in `KNOWN_ISSUES.md` & `PORT-010_SEO_AUDIT_REPORT.md`. |
| `AUD-010-004` | **Low** | Bilingual SEO (Single-Page Routing `AD-003`) | Single-page anchor architecture has no separate `/ta/` URL, so `hreflang` alternate URLs cannot be validly emitted. | Architectural review of `AD-003` and `index.html`. | Search engines index a single primary URL rather than distinct EN and TA landing pages. | Intentionally omitted invalid `hreflang` links per `PORT-010 §2`. Documented optional post-launch `/ta/index.html` pre-render enhancement (requires owner approval). | **DOCUMENTED** | Verified `index.html` contains no invalid `hreflang` (`seo.test.tsx`). |
| `AUD-010-005` | **Low** | Mobile Performance / CLS (`PrivacyPreferenceCentre.tsx`) | Mobile Lighthouse measured `CLS = 0.114` (Performance `96/100`) on `aside.fixed` bottom consent banner when `Plus Jakarta Sans` swapped in. | Lighthouse `13.9.1` Mobile JSON (`layout-shifts`: `aside.fixed`, score `0.1135`, cause: `plusjakartasans...woff2`). | Slight vertical expansion of bottom consent banner on mobile first visit (zero shift once decided). | Documented for optional pre-launch polish (metric-adjusted fallback `@font-face` or self-hosted preloaded font subset). Not blocking (`96/100` Mobile Performance). | **OPEN (LOW)** | Recorded in `PORT-010_PERFORMANCE_AUDIT_REPORT.md`. |
| `AUD-010-006` | **Info** | Best Practices (`vite.config.ts`) | Lighthouse informational audit `valid-source-maps` noted missing public source maps for large first-party JS chunks. | Lighthouse `13.9.1` Desktop JSON (`score: 0` informational; Best Practices still `100/100`). | No user impact; intentional omission avoids shipping raw TypeScript source maps to public GitHub Pages. | Retained current Vite production build default (`sourcemap: false`). | **ACCEPTED BY DESIGN** | Lighthouse Best Practices **`100/100`**. |

---

## 2. Privacy & Security Audit Verification

| Security / Privacy Control | Verification Result | Evidence |
|---|---|---|
| GA4 strictly consent-gated | `VERIFIED` | `privacy.test.tsx` & `integration.test.tsx` confirm zero GA4 script/PII before explicit opt-in (`PEND-012` open). |
| EmailJS credentials not exposed | `VERIFIED` | `0` secrets or keys in source or `dist/`; `PEND-013` remains `BLOCKED`. |
| Owner private phone excluded | `VERIFIED` | `0` phone numbers in source, metadata, JSON-LD, or `dist/`. |
| External links safety | `VERIFIED` | Safe HTTP(S) URL validator (`src/utils/url.ts`) + `rel="noopener noreferrer"` on external anchors. |
| Dependency vulnerabilities | `VERIFIED` | `npm audit`: **`0 vulnerabilities`** across `280` packages. |
| Unnecessary third-party scripts | `VERIFIED` | Only Google Fonts stylesheet and consent-gated GA4 (inactive without ID + consent). |
