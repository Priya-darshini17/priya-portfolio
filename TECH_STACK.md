# TECHNOLOGY STACK SPECIFICATION — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-STACK-001`  
**Phase:** `PORT-002` (Software Architecture & Technical Foundation)  
**Last Updated:** 2026-12-21  
**Authoritative Lockfile:** `package-lock.json` (`npm 11.13.0`)  

---

## 1. Local & CI Runtime Environment

| Component | Exact Verified Version | Reason for Selection | Compatibility | Maintenance Status | Known Limitations / Security Notes |
|---|---|---|---|---|---|
| **Node.js** | `v24.16.0` (engines `>=20.19.0`) | Active LTS runtime matching CI (`node-version: 24`) | Full compatibility with Vite 6, Vitest 5, TS 5.8, ESLint 9 | Actively maintained LTS | Keep CI and local major versions aligned |
| **npm** | `11.13.0` (engines `>=10.0.0`) | Bundled with Node; single authoritative `package-lock.json` (`AD-001`) | Native Windows & GitHub Actions `cache: npm` | Actively maintained | Always run `npm ci` in CI for lockfile integrity |
| **Git** | `2.56.0.windows.1` | Approved version control (`D-069`) | GitHub Actions & semantic release tags | Actively maintained | Local repo initialized on `main`; remote private repo `PEND-001` |

---

## 2. Core Application & Build Stack (Installed & Verified)

| Technology | Exact Installed Version | Reason for Selection | Compatibility | Maintenance Status | Known Limitations / Security Considerations |
|---|---|---|---|---|---|
| **React & React DOM** | `19.3.1` | Approved static React SPA framework (`D-065`) | Full support with `@vitejs/plugin-react@4.7.0` and `@testing-library/react@16.3.3` | Active current major | Client-side rendering only (per `D-074`) |
| **Vite** | `6.4.6` | Approved fast ESM bundler (`D-066`) | Compatible with `@tailwindcss/vite@4.3.5` and `vitest@5.1.2` | Maintained stable major | `VITE_*` variables are public in client bundle; never store secrets |
| **TypeScript** | `5.8.3` | Approved strict typed language (`D-067`) | Full strict mode + project references (`tsconfig.app.json` & `tsconfig.node.json`) | Actively maintained | Compile-time only; runtime form validation still required |
| **Tailwind CSS** | `4.3.5` (`@tailwindcss/vite@4.3.5`) | Approved utility CSS framework (`D-068`) with CSS-first `@theme` tokens | Native Vite plugin, zero legacy PostCSS config needed | Active current major | Targets modern browsers (aligns with `D-089`) |

---

## 3. Quality, Linting & Testing Stack (Installed & Verified)

| Technology | Exact Installed Version | Reason for Selection | Compatibility | Maintenance Status | Known Limitations / Security Considerations |
|---|---|---|---|---|---|
| **Vitest** | `5.1.2` | Native Vite ESM unit/component test runner | Peer-compatible with `vite@^6.4.0` and `jsdom@26.1.0` | Active current major | Upgraded from v3 → v5.1.2 during `PORT-002` to eliminate `tinypool` critical & `@vitest/mocker` moderate CVEs (`0` vulnerabilities) |
| **Testing Library** | `@testing-library/react@16.3.3`, `@testing-library/jest-dom@6.9.1`, `jsdom@26.1.0` | Accessible DOM-centric component testing | Compatible with React 19 & Vitest 5 | Actively maintained | Browser/E2E testing (e.g., Playwright + axe-core) planned for `PORT-004+` audit phase |
| **ESLint** | `9.39.5` + `typescript-eslint@8.76.0` | Type-aware static analysis (`strictTypeChecked`, `no-explicit-any`) | Full compatibility with `eslint-plugin-react-hooks@5.2.0` & `eslint-config-prettier@10.2.0` | Maintenance notice (`ESLint 10` released; tracked in `KNOWN_ISSUES.md` `ISS-008`) | Plan upgrade to ESLint 10 once React Hooks plugin & `typescript-eslint` confirm full v10 peer alignment |
| **Prettier** | `3.10.3` | Deterministic code formatting verified in CI | Integrated cleanly with `eslint-config-prettier` | Actively maintained | Markdown governance files excluded in `.prettierignore` to preserve deliberate table formatting |

---

## 4. Dependency Pinning & Update Strategy

- **Range Constraints:** `package.json` uses caret (`^`) for semver-stable packages and tilde (`~`) for `typescript` (`~5.8.3`) to prevent unexpected compiler breaking changes.
- **Authoritative Lockfile:** `package-lock.json` pins every direct and transitive dependency to an exact version and SHA-512 integrity hash; CI executes `npm ci` exclusively.
- **Security Cadence:** Run `npm audit --audit-level=high` on every PR/push in GitHub Actions; remediate high/critical advisories prior to any release tag.
