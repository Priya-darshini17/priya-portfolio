# PORT-009 REGRESSION TEST REPORT

**Document ID:** `DOC-PORT009-REG-001`  
**Prompt ID:** `PORT-009-001`  
**Phase:** `PORT-009`  
**Last Updated:** 2026-12-21  

---

## 1. Exact Command Execution Evidence

| Command | Exit Code | Result | Details |
|---|---|---|---|
| `npm run typecheck` (`tsc -b --noEmit`) | `0` | `PASS` | Zero TypeScript errors across strict `app` and `node` configs |
| `npm run lint` (`eslint .`) | `0` | `PASS` | `0` errors; `4` pre-existing non-blocking `react-refresh/only-export-components` warnings on provider files |
| `npm run format:check` (`prettier --check .`) | `0` | `PASS` | `All matched files use Prettier code style!` |
| `npm run test` (`vitest run`) | `0` | `PASS` | **`11` test files passed (11), `49/49` tests passed** in `3.38s` |
| `npm run build` (`tsc -b && vite build`) | `0` | `PASS` | Built in `4.52s` (`dist/index.html` `2.57 kB`, CSS `7.26 kB` gzip, `react` `4.34 kB` gzip, main `96.81 kB` gzip, async `RibbonScene` `134.62 kB` gzip) |
| `npm audit` | `0` | `PASS` | `found 0 vulnerabilities` (280 packages audited) |

---

## 2. Complete Per-File Test Breakdown (`11` Files, `49` Tests)

| Test File | Tests | Result | Regression Coverage |
|---|---|---|---|
| `src/test/contrast.test.ts` | 6 | `PASS` | Dark & Light WCAG 2.2 AA contrast token math |
| `src/test/smoke.test.tsx` | 3 | `PASS` | App shell render, safe empty env defaults, EN/TA locale defaults |
| `src/test/providers.test.tsx` | 3 | `PASS` | Theme, Locale & Motion provider toggling & persistence |
| `src/test/components.test.tsx` | 4 | `PASS` | 17 foundational primitives, external `rel`, form states, Tamil Unicode |
| `src/test/core-portfolio.test.tsx` | 6 | `PASS` | Sticky Header (10 items), Hero CTAs, About, 8 confirmed Skills, empty Experience, Education |
| `src/test/showcase.test.tsx` | 4 | `PASS` | Projects filter, CaseStudyPanel, Cert credential privacy, Achievements, Freelance confidentiality |
| `src/test/contact.test.tsx` | 7 | `PASS` | 4-field validation, Unicode names, 20–2,000 char counter, loading/retry/reset, honeypot, 3/10-min rate limit, EmailJS mocks |
| `src/test/privacy.test.tsx` | 2 | `PASS` | Privacy banner/modal, Accept All, Withdraw Consent, GA4 consent gate |
| `src/test/hero3d.test.tsx` | 5 | `PASS` | Responsive 3D tiers, eligibility gates, SVG fallback, ErrorBoundary, init failure |
| `src/test/responsive.test.tsx` | 4 | `PASS` | 17 viewports tier map, mobile drawer close on select, BackToTop, landmarks & single H1 |
| `src/test/integration.test.tsx` | 5 | `PASS` | OS theme/motion detection, EN↔TA reload restoration, `status: pending` gating, Reject/Customize privacy + Contact independence & zero PII in `dataLayer` |
