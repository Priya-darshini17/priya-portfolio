# PORT-010 PERFORMANCE AUDIT REPORT — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-PORT010-PERF-001`  
**Phase:** `PORT-010` (SEO, Accessibility & Performance Audit)  
**Prompt ID:** `PORT-010-001`  
**Audit Date:** 2026-12-21  
**Measurement Environment:** Local `vite preview` (`dist/` production build) audited via Lighthouse `13.9.1` on HeadlessChrome `159.0.0.0` (Windows 11 x64)  

---

## 1. Executive Summary — Lab Lighthouse Results

> **Important Distinction:** All scores and Core Web Vitals below are **laboratory measurements** collected against a local production preview build. **No real-user field data (CrUX / RUM)** exists yet because the site is not publicly deployed.

### 1.1 Desktop Lighthouse (`--preset=desktop`) — Before vs. After Remediation

| Metric / Category | Initial Audit (Before Fix) | Re-Verified Audit (After `AUD-010-002` Fix) | Delta / Status |
|---|---|---|---|
| **Performance** | `87 / 100` | **`100 / 100`** | **+13** (`PASS`) |
| **Accessibility** | `100 / 100` | **`100 / 100`** | `PASS` |
| **Best Practices** | `100 / 100` | **`100 / 100`** | `PASS` |
| **SEO** | `100 / 100` | **`100 / 100`** | `PASS` |
| **First Contentful Paint (FCP)** | `0.6 s` | **`0.6 s`** (score `0.99`) | `GOOD` |
| **Largest Contentful Paint (LCP)** | `0.6 s` | **`0.6 s`** (score `1.00`) | `GOOD` (`≤ 2.5 s`) |
| **Total Blocking Time (TBT)** | `0 ms` | **`0 ms`** (score `1.00`) | `GOOD` (INP lab proxy) |
| **Cumulative Layout Shift (CLS)** | `0.252` (score `0.49` — **FAIL**) | **`0.001`** (score `1.00`) | **-0.251** (`GOOD`, `≤ 0.1`) |
| **Speed Index** | `0.6 s` | **`0.6 s`** (score `1.00`) | `GOOD` |
| **Time to Interactive (TTI)** | `0.6 s` | **`0.6 s`** (score `1.00`) | `GOOD` |

### 1.2 Mobile Lighthouse (Default Mobile Throttling Preset)

| Metric / Category | Lab Measurement | Score / Status | Notes |
|---|---|---|---|
| **Performance** | **`96 / 100`** | `GOOD` | Minor webfont swap shift on fixed bottom consent banner (`aside.fixed`) |
| **Accessibility** | **`100 / 100`** | `PASS` | `0` automated axe violations |
| **Best Practices** | **`100 / 100`** | `PASS` | Clean console, valid security posture |
| **SEO** | **`100 / 100`** | `PASS` | Full metadata, robots, crawlability |
| **First Contentful Paint (FCP)** | `1.5 s` | `0.95` (`GOOD`) | Google Fonts preconnect active |
| **Largest Contentful Paint (LCP)** | `1.5 s` | `1.00` (`GOOD`) | Static SVG fallback renders immediately; `0 B` Three.js downloaded on mobile |
| **Total Blocking Time (TBT)** | `40 ms` | `1.00` (`GOOD`) | Zero main-thread contention |
| **Cumulative Layout Shift (CLS)** | `0.114` | `0.86` (`NEEDS IMPROVEMENT`) | Caused by `Plus Jakarta Sans` font swap inside `PrivacyPreferenceCentre` fixed banner (`AUD-010-005`) |
| **Speed Index** | `1.5 s` | `1.00` (`GOOD`) | Fast above-the-fold paint |

---

## 2. Production Bundle Analysis (`npm run build` — Vite `6.4.6`)

| Asset | Raw Size | Gzip Size | Loading Behavior |
|---|---|---|---|
| `dist/index.html` | `4.89 kB` | `1.56 kB` | Entry HTML with inline anti-flash theme/locale/motion script & JSON-LD |
| `dist/assets/index-LfuuhaKG.css` | `34.39 kB` | `7.29 kB` | Tailwind CSS v4 + design tokens + responsive/Tamil typography |
| `dist/assets/react-BpaniaUk.js` | `12.35 kB` | `4.34 kB` | Vendor React chunk (`manualChunks`) |
| `dist/assets/index-DdNTu_fC.js` | `337.43 kB` | `96.69 kB` | Application shell, all sections, EN/TA dictionaries, EmailJS client |
| `dist/assets/RibbonScene-BZX2vFtg.js` | `538.20 kB` | `134.62 kB` | **Async lazy chunk (`React.lazy`)** — loaded ONLY on capable desktop/laptop viewports with WebGL + full motion (`0 B` on mobile, reduced-motion, or `saveData`) |

### Bundle Observations
- **Initial Critical JS (Mobile / Fallback):** `101.03 kB` gzip (`react` + `index` chunks).
- **3D Isolation Preserved:** `three@0.188.0` is strictly isolated in `RibbonScene-*.js`; Vite emits a standard >500 kB raw chunk advisory for Three.js, which is expected and mitigated by lazy loading and mobile/reduced-motion exclusion.
- **Source Maps Note:** Lighthouse Best Practices flagged informational `valid-source-maps` (`Missing source maps for large first-party JavaScript`); production builds intentionally omit public `.map` files to keep static GitHub Pages deployments lean and avoid exposing raw TypeScript sources publicly.

---

## 3. Asset, Font & Runtime Performance Audit

- **Fonts (`index.html`):** `<link rel="preconnect">` to `fonts.googleapis.com` and `fonts.gstatic.com` with `display=swap`. Only required weights are requested (`Instrument Serif`, `Plus Jakarta Sans 400–700`, `Noto Serif Tamil 500–600`, `Noto Sans Tamil 400–600`).
- **Images / SVGs:** No heavy unoptimized raster assets exist in the repo yet (`PEND-003`, `PEND-006` pending owner originals). Brand assets (`favicon.svg`, `og-preview.svg`, `HeroRibbonVisual.tsx`) are lightweight inline/static SVGs with explicit aspect ratios.
- **Runtime & GPU Lifecycle:**
  - `useActiveSection.ts` uses `IntersectionObserver` (no unthrottled scroll layout thrashing).
  - `BackToTop.tsx` uses a passive scroll listener (`{ passive: true }`).
  - `RibbonScene.tsx` pauses `requestAnimationFrame` when offscreen (`IntersectionObserver`) or when `document.hidden === true`, handles `webglcontextlost`, and disposes geometry/material/renderer on unmount.

---

## 4. Retained Open Performance Gates

1. **Field Core Web Vitals (CrUX / Real-User LCP, INP, CLS):** `NOT VERIFIED` until post-deployment production traffic exists.
2. **Physical-Device GPU & Thermal Profiling (`PORT-007` / `PORT-008`):** `NOT VERIFIED` on real mobile/laptop GPUs (headless Chromium uses `--disable-gpu`).
3. **Mobile Consent Banner Font-Swap CLS (`AUD-010-005`, `0.114`):** Tracked as low-severity optimization opportunity (metric-adjusted fallback font `@font-face` or self-hosted preloaded WOFF2 in a future polish pass).
4. **Future Owner Media Optimization (`PEND-003`, `PEND-006`):** When original profile photos and project screenshots arrive, generate responsive WebP/AVIF copies with explicit `width`/`height` and `loading="lazy"` while keeping originals untouched (`D-094`).
