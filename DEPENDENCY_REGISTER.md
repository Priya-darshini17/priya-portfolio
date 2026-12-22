# DEPENDENCY REGISTER — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-DEPS-001`  
**Phase:** `PORT-007` (Cinematic Animations, Immersive 3D Hero & Motion Engineering)  
**Last Updated:** 2026-12-21  
**Audit Status:** `0 vulnerabilities` (`npm audit` verified `2026-12-21`, 280 total packages audited)  

---

## 1. Installed Production Dependencies (`PORT-002`)

| Package | Version Range | Exact Locked Version | Purpose | Bundle Impact |
|---|---|---|---|---|
| `react` | `^19.1.0` | `19.3.1` | Core UI runtime (`D-065`) | Split into dedicated `react` vendor chunk |
| `react-dom` | `^19.1.0` | `19.3.1` | DOM renderer for React 19 | Included in `react` vendor chunk |
| `lucide-react` | `^1.94.0` | `1.94.0` | Minimalist `1.5px` stroke icons (`DD-007`, installed in `PORT-003`) | Tree-shaken named imports only |
| `@emailjs/browser` | `^5.0.3` | `5.0.3` | Client-side EmailJS contact notification boundary (`D-075`, installed in `PORT-006`) | Lightweight client SDK; isolated in `src/features/contact/emailjsService.ts` |
| `three` | `^0.188.0` | `0.188.0` | Procedural Hero 3D flowing ribbon (`D-024`, `DD-008`, installed in `PORT-007`) | Strictly isolated in async `RibbonScene` chunk (`134.62 kB` gzip; `0 B` on fallback/mobile) |

---

## 2. Installed Development Dependencies (`PORT-002`)

| Package | Version Range | Exact Locked Version | Purpose |
|---|---|---|---|
| `vite` | `^6.3.5` | `6.4.6` | Static application bundler & dev server (`D-066`) |
| `@vitejs/plugin-react` | `^4.4.1` | `4.7.0` | React Fast Refresh & JSX transform for Vite |
| `typescript` | `~5.8.3` | `5.8.3` | Strict static type checking (`D-067`) |
| `tailwindcss` | `^4.1.7` | `4.3.5` | Utility-first CSS framework (`D-068`) |
| `@tailwindcss/vite` | `^4.1.7` | `4.3.5` | Native Vite plugin for Tailwind CSS v4 |
| `vitest` | `^5.1.2` | `5.1.2` | Unit & component test runner (remediated `tinypool`/`@vitest/mocker` CVEs) |
| `jsdom` | `^26.1.0` | `26.1.0` | Browser DOM simulation environment for Vitest |
| `@testing-library/react` | `^16.3.0` | `16.3.3` | Accessibility-oriented React component testing |
| `@testing-library/jest-dom` | `^6.6.3` | `6.9.1` | Semantic DOM assertion matchers |
| `eslint` | `^9.27.0` | `9.39.5` | Static linting engine |
| `@eslint/js` | `^9.27.0` | `9.39.5` | Official ESLint core ruleset |
| `typescript-eslint` | `^8.32.1` | `8.76.0` | Type-checked TypeScript ESLint rules |
| `eslint-plugin-react-hooks` | `^5.2.0` | `5.2.0` | React Hooks correctness rules |
| `eslint-plugin-react-refresh` | `^0.4.20` | `0.4.26` | Vite React Fast Refresh safety checks |
| `eslint-config-prettier` | `^10.1.5` | `10.2.0` | Disables ESLint rules conflicting with Prettier |
| `globals` | `^16.1.0` | `16.5.0` | Standard browser global definitions for ESLint |
| `prettier` | `^3.5.3` | `3.10.3` | Code formatter |
| `@types/react` | `^19.1.4` | `19.3.4` | TypeScript definitions for React |
| `@types/react-dom` | `^19.1.4` | `19.3.0` | TypeScript definitions for React DOM |
| `@types/node` | `^22.15.19` | `22.20.8` | TypeScript definitions for Node config files |
| `@types/three` | `^0.187.0` | `0.187.0` | TypeScript definitions for `three` (installed in `PORT-007`) |

---

## 3. Planned Future Dependencies (NOT Installed in `PORT-002`)

Per `PORT-002` discipline ("Avoid installing dependencies without a defined purpose"), the following libraries are planned and deferred until their respective implementation phases:

| Planned Package | Target Phase | Purpose | Isolation / Governance Requirement |
|---|---|---|---|
| `@playwright/test` + `@axe-core/playwright` | `PORT-008+` (Audit) | Real-browser E2E, responsive, & WCAG 2.2 AA accessibility auditing | Dev-only; zero production bundle impact |
