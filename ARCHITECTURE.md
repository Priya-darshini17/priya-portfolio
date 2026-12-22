# SOFTWARE ARCHITECTURE SPECIFICATION — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-ARCH-001`  
**Phase:** `PORT-002` (Software Architecture & Technical Foundation)  
**Status:** `VERIFIED — AWAITING OWNER APPROVAL`  
**Last Updated:** 2026-12-21  
**Baseline:** `PORT-000` (`APPROVED`), `PORT-001` (`APPROVED`, `DD-001`–`DD-012` `APPROVED`)  

---

## 1. Architectural Overview

The Priyadarshini K. Premium Portfolio Website is engineered as a **zero-backend static single-page React application** built with **Vite**, **TypeScript (strict)**, and **Tailwind CSS v4**, validated via **GitHub Actions** and designed for static hosting on **GitHub Pages** (`D-065`–`D-074`).

- **No Architectural Substitutions:** Next.js, Vercel, custom backend servers, and databases are strictly excluded per `D-074`.
- **Phase Boundary:** `PORT-002` establishes the scaffold, tooling, tokens, env safety, test runner, and CI/CD foundation. Portfolio UI sections, Hero, 3D ribbon, Navigation, Project cards, and Contact form UI are deferred to `PORT-003+`.

---

## 2. Folder Structure & Architectural Boundaries

```text
priya portfolio/
├── .github/workflows/
│   ├── ci.yml                 # PR & push validation (audit, typecheck, lint, format, test, build)
│   └── deploy.yml             # Gated GitHub Pages deployment (manual/tag only, blocked until PEND-001)
├── public/                    # Static unbundled files (robots.txt, sitemap.xml, favicons, OG image)
├── src/
│   ├── app/                   # Application shell, root composition, providers
│   ├── components/            # Shared, domain-agnostic UI primitives (buttons, cards, modals, states)
│   ├── sections/              # Top-level 10 approved portfolio sections (Home through Contact)
│   ├── features/              # Stateful vertical slices (theme, locale, privacy-consent, contact-form, hero-3d)
│   ├── hooks/                 # Reusable custom React hooks (reduced-motion, scroll-spy, intersection)
│   ├── utils/                 # Pure, framework-agnostic utilities (validation, rate-limit window, formatting)
│   ├── types/                 # Shared TypeScript interfaces and domain contracts
│   ├── constants/             # Confirmed static metadata and storage keys (zero invented personal data)
│   ├── config/                # Typed public environment parsing (src/config/env.ts)
│   ├── styles/                # Design tokens (tokens.css) and Tailwind v4 entry (index.css)
│   ├── locales/               # Structured EN & TA translation dictionaries (owner-approved copy only)
│   ├── test/                  # Vitest setup and test suites
│   ├── main.tsx               # React 19 strict root entrypoint
│   └── vite-env.d.ts          # Typed Vite client environment definitions
├── .env.example               # Public VITE_* variable template (names only, zero values/secrets)
├── .gitignore                 # Excludes node_modules, dist, .env*.local, assets-originals/
├── index.html                 # Static entry with blocking zero-flash theme initialization script
├── package.json               # Single authoritative npm manifest (lockfile: package-lock.json)
├── tsconfig.json / *.json     # Strict TypeScript project references (app + node)
├── vite.config.ts             # Vite 6 + Tailwind v4 plugin + base URL + manual chunking
├── vitest.config.ts           # Vitest 5 + jsdom unit/component test configuration
└── eslint.config.js           # ESLint 9 flat config + strictTypeChecked + Prettier integration
```

### Key Boundary Rules
- **Content vs. Presentation:** All user-facing copy lives in `src/locales/` and owner-approved data modules, never hardcoded inside layout components.
- **Behaviour vs. Infrastructure:** Third-party adapters (`EmailJS`, `GA4`, `localStorage`) are isolated inside `src/features/` and `src/config/env.ts` so UI components remain pure and testable.
- **Original Assets Separation (`D-094`):** Untouched owner originals are excluded from `public/` and ignored via `assets-originals/` in `.gitignore`; only web-optimized copies enter the build.

---

## 3. Bilingual Infrastructure (`D-017`–`D-021`, `DD-004`)

- **Locale Contract:** Strictly typed `SupportedLocale = 'en' | 'ta'` (`src/types/locale.ts`) with `'en'` as default.
- **Translation Key Strategy:** Namespaced nested JSON/TypeScript dictionaries (`nav.*`, `hero.*`, `sections.*`, `contact.*`, `privacy.*`, `meta.*`) where `ta` must satisfy the exact TypeScript type of `en` (`typeof enDictionary`) — giving **compile-time missing-translation detection** via `tsc --noEmit`.
- **HTML `lang` & Persistence:** Switching locale updates `document.documentElement.lang` (`"en"` / `"ta"`), persists to `localStorage['pk-locale']`, and dynamically updates page `<title>` and `<meta name="description">`.
- **Tamil Font Loading & Metrics:** `tokens.css` activates `Noto Serif Tamil` / `Noto Sans Tamil`, increases line-height (`1.35` headings / `1.72` body), and zeroes `letter-spacing` under `[lang="ta"]`. Tamil `.woff2` subsets will use `unicode-range` splitting so English-only visitors incur zero Tamil font download penalty.
- **No Unapproved Copy:** Zero machine-generated Tamil strings are published without explicit owner sign-off (`PEND-015`).

---

## 4. Routing & GitHub Pages Compatibility Assessment (`D-070`, `D-072`)

### 4.1 Static Single-Page Anchor Routing (`AD-003`)
- Because all 10 approved sections form a cohesive narrative portfolio (`UI_UX_STRATEGY.md`), **hash/anchor navigation (`#home` through `#contact`)** is selected over multi-path `react-router` client routing.
- **Base URL & Assets:** `vite.config.ts` reads `VITE_BASE_PATH` (default `'/'` for custom domain; configurable to `'/repo-name/'` for GitHub project pages). Static assets in `public/` will resolve relative to `import.meta.env.BASE_URL`.
- **Browser Refresh & 404 Behaviour:** Anchor URLs (`/#projects`) never trigger GitHub Pages `404` on browser refresh. A branded static `public/404.html` will be added in `PORT-003+` for mistyped paths.
- **Custom Domain Compatibility:** Changing from `username.github.io/repo/` to a custom domain (`PEND-011`) requires only updating `VITE_BASE_PATH=/` and `VITE_SITE_URL` in GitHub Actions variables plus DNS/`CNAME` configuration.

### 4.2 Private Repository + GitHub Pages Compatibility (`ISS-001` / `PEND-001`)
- **Official GitHub Policy Verified (`2026-12-21`):**
  - Publishing a public GitHub Pages site from a **private** repository requires **GitHub Pro** (personal account — also included in verified GitHub Student Developer Pack), **GitHub Team**, or **GitHub Enterprise Cloud/Server**.
  - **GitHub Free** only supports GitHub Pages on **public** repositories.
  - Publishing a *privately access-controlled* Pages site requires GitHub Enterprise Cloud (not needed for a public portfolio).
- **Current Status:** `BLOCKED` (`PEND-001`) — Agent does not have access to Priyadarshini's GitHub account plan. Repository visibility will **never** be changed automatically, and hosting will **never** be switched without a documented change request and owner approval (`D-072`, `D-074`).

---

## 5. Third-Party Integration Boundaries (EmailJS & GA4)

### 5.1 EmailJS Contact Boundary (`D-075`–`D-081`)
- **Client Configuration:** Consumes only public `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` via `getPublicClientConfig()` (`PEND-013`).
- **Security Model:** Browser-bundled EmailJS keys are **public client identifiers**, not backend secrets. Protection relies on:
  1. EmailJS dashboard domain allowlisting and account quotas (owner-configured).
  2. Hidden honeypot input (`aria-hidden="true"`, `tabindex="-1"`).
  3. Browser-side best-effort throttle (`3 submissions / 10 min` via `localStorage['pk-contact-submissions']`), explicitly documented as non-tamper-proof (`D-079`).
- **State Machine:** `idle → validating → submitting (button disabled) → success (confirmed EmailJS 200 → reset form) | error (preserve form values + inline retry)`. Owner notification only.

### 5.2 Google Analytics 4 (GA4) Consent Boundary (`D-082`–`D-084`)
- **Zero Pre-Consent Loading:** `index.html` contains **no** static `gtag.js` script tag.
- **Consent Gate:** GA4 script injection executes **only** if `VITE_GA4_MEASUREMENT_ID` is configured (`PEND-012`) **and** the visitor explicitly grants analytics consent via the bilingual Privacy Preference Centre (`Accept All` or `Customise → Analytics ON`).
- **Consent Withdrawal:** Withdrawing consent sets `window['ga-disable-<MEASUREMENT_ID>'] = true`, clears analytics consent state in `localStorage['pk-privacy-consent']`, and stops further event dispatches.

---

## 6. Security & Performance Architecture (`D-096`–`D-099`, `D-091`)

- **Security:** HTTPS enforced by GitHub Pages; `referrer` meta policy set to `strict-origin-when-cross-origin`; strict TypeScript + ESLint `no-explicit-any`; `npm audit --audit-level=high` in CI; safe external links (`rel="noopener noreferrer"` enforced in UI components); CSP via `<meta http-equiv="Content-Security-Policy">` evaluated in `PORT-003+` once exact font/EmailJS/GA4 origins are confirmed (documenting that GitHub Pages does not support custom HTTP response headers per `ISS-003`).
- **Performance:** Vite 6 tree-shaking & `manualChunks` vendor splitting; 3D Hero ribbon isolated in an async lazy-loaded chunk (`React.lazy` / dynamic `import()`) so initial LCP/FCP never waits on WebGL; responsive WebP/AVIF images with explicit dimensions and `loading="lazy"`; bundle size analysis via `vite build` output checks.
- **Honest Compliance Boundary:** Full security, contrast, WCAG 2.2 AA, and Lighthouse performance compliance are **not** claimed in `PORT-002`; they will be audited after UI implementation.

---

## 7. Architecture Decision Register (`AD-001`–`AD-009`)

> **Governance Rule:** All Architecture Decisions below are marked `PROPOSED` and await explicit owner approval at the close of `PORT-002`.

| Decision ID | Problem | Selected Approach | Alternatives Considered | Rationale | Security Impact | Performance Impact | Trade-offs | Approval Status |
|---|---|---|---|---|---|---|---|---|
| `AD-001` | Package manager & lockfile determinism | Single package manager: `npm` (`11.13.0`) with committed `package-lock.json` and `npm ci` in CI | `pnpm`, `yarn` | Zero extra tooling on Windows/CI, native to Node 24 LTS, avoids Windows sandbox symlink issues | Deterministic installs via `npm ci` + built-in `npm audit` | Fast cached CI installs | Slightly larger `node_modules` disk footprint than `pnpm` | `PROPOSED` |
| `AD-002` | Tailwind CSS integration in Vite 6 | Tailwind CSS `v4.3.5` via `@tailwindcss/vite` + CSS custom properties (`tokens.css`) | Tailwind v3 + PostCSS + `tailwind.config.js` | Native Vite plugin, faster builds, CSS-first theme tokens matching `DD-001`–`DD-006` | Neutral | Faster dev HMR and smaller CSS output | Requires modern browsers (aligns with `D-089`) | `PROPOSED` |
| `AD-003` | Static routing compatible with GitHub Pages | Single-page hash/anchor navigation (`#home`–`#contact`) + static `404.html` fallback | `react-router-dom` BrowserRouter (needs 404 SPA hack) or HashRouter | Zero routing library overhead, zero GitHub Pages refresh 404 errors, matches single-page IA | Reduces client dependency surface | Zero router JS bundle cost | Deep-linked standalone pages (e.g., separate blog) would require adding a router later | `PROPOSED` |
| `AD-004` | Zero-flash theme initialization | Inline pre-paint `<script>` in `index.html` reading `localStorage['pk-theme']` / `prefers-color-scheme` | React `useEffect` theme application (causes flash) | Eliminates dark/light FOUC before React hydrates (`D-015`) | Inline script must be hash-allowlisted if strict meta CSP is enabled | Zero render blocking network calls | Requires tiny inline script maintenance | `PROPOSED` |
| `AD-005` | TypeScript strictness & code quality | Strict TS 5.8 (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`) + ESLint 9 `strictTypeChecked` + Prettier | Relaxed TS config | Catches null/undefined, locale key mismatches, and unsafe `any` at compile time | Prevents unsafe runtime type coercions | Zero runtime overhead | Slightly stricter authoring discipline | `PROPOSED` |
| `AD-006` | Unit & component testing stack | `Vitest 5.1.2` + `jsdom 26.1.0` + `@testing-library/react 16.3.3` | Jest + Babel/ts-jest | Native Vite ESM compatibility, fast execution, remediated all `tinypool`/`@vitest/mocker` CVEs (`0` vulnerabilities) | `0` known vulnerabilities in `npm audit` | Fast CI test runs (~1.3s) | Vitest 5 is a major version (well-aligned with Vite 6) | `PROPOSED` |
| `AD-007` | Bilingual key safety & missing-key detection | TypeScript-enforced dictionary parity (`ta` typed against `en` schema) | Runtime-only i18n JSON without type checking | Guarantees 100% translation key coverage at build time | Neutral | Zero heavy runtime i18n framework overhead | Translation updates go through typed files + build check | `PROPOSED` |
| `AD-008` | 3D Hero bundle isolation | Dynamic `import()` / `React.lazy` chunk boundary for future 3D ribbon + static SVG default | Static top-level import of WebGL library | Protects initial FCP/LCP and avoids shipping WebGL code to reduced-motion/fallback users | Isolates WebGL surface | Major positive LCP/TBT impact | Requires async loading fallback state (already designed in `DD-008`) | `PROPOSED` |
| `AD-009` | CI validation & gated Pages deployment | Separate `ci.yml` (push/PR validation) and `deploy.yml` (manual/tag release only, gated by full `npm run verify`) | Auto-deploy on every `main` push | Prevents broken builds or premature public launch before `PEND-001` & owner sign-off | `npm audit --audit-level=high` + least-privilege `permissions` | No impact on runtime | Requires explicit tag/dispatch to publish | `PROPOSED` |
