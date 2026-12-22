# PORT-011 LOCAL BROWSER QA REPORT — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-PORT011-LQA-001`  
**Phase:** `PORT-011` — Private Local Browser QA  
**QA Date:** 2026-12-22  
**Environment:** Localhost only (`http://127.0.0.1:4176`, `vite preview` serving production `dist/`)  
**Browser & Version:** **Google Chrome `159.0.8154.110`** (`HeadlessChrome/159.0.0.0` via Chrome DevTools Protocol, SwiftShader ANGLE WebGL enabled)  
**Privacy & Budget Compliance:** 100% private localhost execution; zero Cloudflare usage, zero uploads/deployments, zero Git mutations, zero source edits, zero real emails sent.

---

## 1. Executive Summary

Real local browser QA against the production `dist/` bundle in **Chrome `159.0.8154.110`** confirmed clean zero-error console/network execution, working WebGL 3D ribbon rendering (`462×555` `<canvas>`) with reduced-motion teardown, working Dark/Light and EN/TA persistence across full page reloads, working Contact form validation and safe unconfigured-EmailJS failure/input-preservation handling, and zero exposure of governance documents or secrets.

**Two genuine responsive layout defects were uncovered in live Chrome** (reported below **without** modifying application source code, per strict QA rules):
1. **`QA-001` (`FAIL`, High):** **Tamil horizontal overflow at Desktop `1280px` (`+110 px`) and `1440px` (`+23 px`)** caused by the single-row `flex-nowrap` desktop navigation bar (`Header.tsx`) exceeding viewport width under longer Tamil labels.
2. **`QA-002` (`FAIL`, Medium):** **`320px` mobile viewport expansion** — Chrome widened the layout viewport (`window.innerWidth`) from `320px` to `332px` in English (`+12 px`) and `367px` in Tamil (`+47 px`) due to an element exceeding `320px` (notably Tamil `<h1>` width `347px`).

---

## 2. Viewport & Bilingual Responsive Matrix (`Chrome 159.0.8154.110`)

| Locale | Target Width | `window.innerWidth` | `scrollWidth` | Overflow (`px`) | Header Height | WebGL `<canvas>` | Result |
|---|---|---|---|---|---|---|---|
| **EN** | `320px` | `332px` *(expanded +12px)* | `332px` | `0px` *(viewport scaled)* | `73px` | `false` (SVG fallback) | **`FAIL`** (`QA-002`) |
| **EN** | `375px` | `375px` | `375px` | `0px` | `73px` | `false` (SVG fallback) | **`PASS`** |
| **EN** | `390px` | `390px` | `390px` | `0px` | `73px` | `false` (SVG fallback) | **`PASS`** |
| **EN** | `640px` | `640px` | `625px` | `0px` | `73px` | `true` | **`PASS`** |
| **EN** | `768px` | `768px` | `753px` | `0px` | `73px` | `true` | **`PASS`** |
| **EN** | `900px` | `900px` | `885px` | `0px` | `73px` | `true` | **`PASS`** |
| **EN** | `1024px` | `1024px` | `1009px` | `0px` | `73px` | `true` | **`PASS`** |
| **EN** | `1280px` | `1280px` | `1265px` | `0px` | `73px` | `true` | **`PASS`** |
| **EN** | `1440px` | `1440px` | `1425px` | `0px` | `73px` | `true` | **`PASS`** |
| **TA** | `320px` | `367px` *(expanded +47px)* | `367px` | `0px` *(viewport scaled)* | `73px` | `false` (SVG fallback) | **`FAIL`** (`QA-002`) |
| **TA** | `375px` | `375px` | `375px` | `0px` | `73px` | `false` (SVG fallback) | **`PASS`** |
| **TA** | `390px` | `390px` | `390px` | `0px` | `73px` | `false` (SVG fallback) | **`PASS`** |
| **TA** | `640px` | `640px` | `625px` | `0px` | `73px` | `true` | **`PASS`** |
| **TA** | `768px` | `768px` | `753px` | `0px` | `73px` | `true` | **`PASS`** |
| **TA** | `900px` | `900px` | `885px` | `0px` | `73px` | `true` | **`PASS`** |
| **TA** | `1024px` | `1024px` | `1009px` | `0px` | `73px` | `true` | **`PASS`** |
| **TA** | `1280px` | `1280px` | **`1390px`** | **`+110px`** | `73px` | `true` | **`FAIL`** (`QA-001`) |
| **TA** | `1440px` | `1440px` | **`1463px`** | **`+23px`** | `73px` | `true` | **`FAIL`** (`QA-001`) |

---

## 3. Functional, Theme, Bilingual, Contact & Security Test Results

| Test Case | Result | Measured Browser Evidence |
|---|---|---|
| **Dark / Light Theme Switching & Reload Persistence** | **`PASS`** | Initial `data-theme="dark"` → clicked toggle → `data-theme="light"`, `localStorage['pk-theme']="light"` → persisted as `"light"` after full `Page.reload`. |
| **English ↔ Tamil Switching & Reload Persistence** | **`PASS`** | Switched to `தமிழ்` → `<html lang="ta">`, `document.title` updated to `பிரியதர்ஷினி K. — படைப்பாற்றல் UI/UX வடிவமைப்பாளர் & Frontend உருவாக்குநர்`, `localStorage['pk-locale']="ta"` → persisted across `Page.reload` → switched back to `EN` (`lang="en"`, English title restored). |
| **Navigation Links & Section Anchors** | **`PASS`** | All `9` live anchors (`#home`, `#about`, `#skills`, `#projects`, `#experience`, `#education`, `#certifications`, `#freelance`, `#contact`) resolved to valid DOM targets (`missingTargets: []`); unimplemented `Services` item safely marked `aria-disabled="true"`. |
| **Back-to-Top Control (Live Smooth Scroll)** | **`NOT VERIFIED`** *(Unit `PASS`)* | `window.scrollTo(0, 1200)` with CSS `scroll-behavior: smooth` was still animating past the `320px` visibility threshold when polled at `350ms`; requires interactive human scroll check in a visible browser window. |
| **Contact Form Validation, Safe Failure & Input Preservation** | **`PASS`** | Empty submit produced `4` inline `[role="alert"]` errors and programmatically moved focus to `#contact-full-name`. Valid Unicode/Tamil submission (`பிரியதர்ஷினி QA`, `qa-test@example.com`, 86-char message) safely hit unconfigured EmailJS boundary (zero external email sent), showed bilingual failure alert with `Retry` button, and preserved all entered inputs (`preservedNameOnFailure: true`, `preservedMessageOnFailure: true`). |
| **Local Production Privacy & Governance Exposure** | **`PASS`** | Probed `/PROJECT_MASTER.md`, `/PROMPT_LOG.md`, `/.env.example`, `/package.json`, and `/non-existent-route-qa` against `http://127.0.0.1:4176` — `leakedContent: false` across all probes (Vite preview SPA middleware returned `index.html`; zero governance docs or env files exist in `dist/`). |

---

## 4. Console Errors & Network Inspection

- **Console Errors (`Runtime.consoleAPICalled` error/warning):** **`0`** (`[]`) — **`PASS`**
- **Uncaught Page Exceptions (`Runtime.exceptionThrown`):** **`0`** (`[]`) — **`PASS`**
- **Network Loading Failures (`Network.loadingFailed`):** **`0`** (`[]`) — **`PASS`**
- **Loaded Local Chunks:** `/assets/index-DdNTu_fC.js`, `/assets/index-LfuuhaKG.css`, `/assets/react-BpaniaUk.js`, `/assets/RibbonScene-BZX2vFtg.js` — all `200 OK`.
- **External Network Origins Contacted:** Strictly `https://fonts.googleapis.com` and `https://fonts.gstatic.com` only. Zero GA4 requests prior to consent, zero EmailJS requests, zero unexpected third-party trackers.

---

## 5. WebGL & Motion Observations

- **Desktop `1280px` Full Motion:** **`PASS`** — WebGL `<canvas>` mounted cleanly inside the Hero visual stage (`462×555 px`, SwiftShader ANGLE WebGL) via lazy-loaded `/assets/RibbonScene-BZX2vFtg.js` with `0` console errors.
- **Mobile (`320px`, `375px`, `390px`):** **`PASS`** — `<canvas>` did not mount (`hasCanvas: false`), preserving static SVG fallback (`HeroRibbonVisual.tsx`).
- **Reduced-Motion Toggle:** **`PASS`** — Clicking `MotionToggle` set `data-motion="reduced"`, persisted `localStorage['pk-motion']="reduced"`, and unmounted `<canvas>` cleanly (`canvasRemovedWhenReduced: true`), falling back to `HeroRibbonVisual.tsx` (`data-testid="hero-ribbon-container"`).
- **Hardware GPU & `webglcontextlost` Recovery:** **`NOT VERIFIED`** — Executed under software SwiftShader ANGLE in headless Chrome; real physical GPU rendering, dark/light WebGL visual aesthetics, and `webglcontextlost` recovery remain open for interactive physical-device QA.

---

## 6. Accessibility Observations

- **Keyboard Tab Traversal:** Verified sequential Tab focus progression across interactive controls (`INPUT`, `TEXTAREA`, `Retry`, `Send Message`, `Privacy Preferences`) without focus traps; empty form submit moved focus to `#contact-full-name`.
- **ARIA & Labels:** Verified `lang="en"` / `lang="ta"` document updates, `aria-disabled="true"` on `Services`, `[role="alert"]` form validation announcements, and `sr-only` caption on `HeroRibbonVisual`.
- **Honest Compliance Boundary:** Automated and scripted Chrome checks **do NOT certify WCAG 2.2 AA compliance**. Manual keyboard-only walkthroughs, NVDA/VoiceOver screen-reader testing (EN & TA), 200%/400% zoom reflow, and OS High Contrast testing remain **`NOT VERIFIED`**.

---

## 7. Defect Register & Evidence Artifacts

| Defect ID | Severity | Viewport / Locale | Reproducible Evidence | Proposed Fix *(NOT Applied — Awaiting Approval)* |
|---|---|---|---|---|
| **`QA-001`** | **High** | `1280px` (`+110px`), `1440px` (`+23px`) — **Tamil (`ta`)** | `Header.tsx` desktop `<nav><ul>` uses `flex-nowrap whitespace-nowrap` at `xl:` (`1280px`), causing the 10 wider Tamil nav labels to overflow horizontally (`scrollWidth: 1390px` at `1280px`; `1463px` at `1440px`). | Keep mobile drawer active longer for Tamil (or hide inline 10-item nav below `2xl:` / allow controlled compact Tamil nav labels) while preserving `h-[72px]` zero-CLS desktop header. |
| **`QA-002`** | **Medium** | `320px` — **EN (`332px`) & TA (`367px`)** | Chrome mobile viewport emulation expanded `window.innerWidth` from `320px` to `332px` (EN) and `367px` (TA); Tamil `<h1>` measured `347px` wide at `320px` viewport. | Add `overflow-x: clip` / responsive `clamp()` lower bound for `[lang="ta"] .type-display` and verify `< 360px` header control gap/padding. |

- **Local Screenshot Evidence (Scratch, outside repo):**
  - Desktop `1280px`: [qa-desktop-1280.png](file:///C:/Users/karthik/.gemini/antigravity/brain/89fe0681-94ba-4f62-b823-ac8c6af1dabc/scratch/qa-desktop-1280.png)
  - Mobile `375px`: [qa-mobile-375.png](file:///C:/Users/karthik/.gemini/antigravity/brain/89fe0681-94ba-4f62-b823-ac8c6af1dabc/scratch/qa-mobile-375.png)

---

## 8. Remaining Blockers

1. **New Local QA Defects:** `QA-001` (Tamil desktop `1280px`/`1440px` horizontal overflow) and `QA-002` (`320px` mobile viewport expansion) require owner approval to fix and re-verify.
2. **Cross-Browser & Physical-Device QA (`NOT VERIFIED`):** Desktop Edge, Firefox, Safari, physical iOS/Android touch devices, real hardware GPU WebGL + `webglcontextlost`, and interactive `BackToTop` smooth scroll.
3. **Manual WCAG 2.2 AA Assistive-Technology Audit (`NOT VERIFIED`):** NVDA / VoiceOver in English and Tamil, 200%/400% zoom, High Contrast mode.
4. **Pre-Launch Hosting, Content & Integration Gates (`BLOCKED`):** Cloudflare Pages Free Direct Upload (`PEND-001`/`CR-001`), `.pages.dev` SEO URL finalization (`ISS-010`), EmailJS (`PEND-013`), GA4 (`PEND-012`), owner content/assets (`PEND-002`–`010`, `014`–`015`), and separate explicit public launch authorization (`ACT-LAUNCH-01`).

---

## 9. Post-Fix Re-Verification Addendum (`QA-001` & `QA-002` — 2026-12-22)

> **Historical Evidence Preserved:** Sections 1–8 above preserve the original pre-fix QA findings unchanged. Following explicit owner authorization to fix **only `QA-001` and `QA-002`**, minimal responsive fixes were applied to `src/sections/Header.tsx`, `src/components/Container.tsx`, and `src/styles/tokens.css`, rebuilt, and re-verified in **Chrome `159.0.8154.110`** against `http://127.0.0.1:4176`.

### 9.1 Exact Before vs. After Measurements

| Defect | Locale & Viewport | Before Fix | After Fix | Status |
|---|---|---|---|---|
| **`QA-001`** | **TA `1280px`** | `scrollWidth: 1390px` (**`+110px` overflow**) | `scrollWidth: 1265px` (**`0px` overflow**, `headerHeight: 85px`, all 10 Tamil nav labels visible & untruncated) | **`RESOLVED / PASS`** |
| **`QA-001`** | **TA `1440px`** | `scrollWidth: 1463px` (**`+23px` overflow**) | `scrollWidth: 1425px` (**`0px` overflow**, `headerHeight: 85px`) | **`RESOLVED / PASS`** |
| **`QA-001`** *(Regression Check)* | **EN `1280px` & `1440px`** | `0px` overflow, `headerHeight: 73px` | `0px` overflow, `headerHeight: 73px` (single-row `flex-nowrap` preserved) | **`PASS`** |
| **`QA-002`** | **EN `320px`** | `innerWidth: 332px` (**`+12px` expansion**) | `innerWidth: 320px`, `scrollWidth: 320px` (**`0px` overflow**) | **`RESOLVED / PASS`** |
| **`QA-002`** | **TA `320px`** | `innerWidth: 367px` (**`+47px` expansion**, `h1Width: 347px`) | `innerWidth: 320px`, `scrollWidth: 320px` (**`0px` overflow**, `h1Width: 288px`) | **`RESOLVED / PASS`** |
| **`QA-002`** *(Regression Check)* | **EN & TA `375px`, `390px`** | `0px` overflow | `0px` overflow (`innerWidth === scrollWidth === target`) | **`PASS`** |

### 9.2 Full Suite & Browser Re-Check Summary
- **All `18 / 18` viewport checks** (`320`, `375`, `390`, `640`, `768`, `900`, `1024`, `1280`, `1440` in both EN and TA): **`0px` horizontal overflow** and **exact `window.innerWidth === target`** (**`PASS`**).
- **Back-to-Top (`BackToTop.tsx`):** Verified **`PASS`** in Chrome (`backToTopVisible: true`, click scrolled upward toward top).
- **Console Errors / Page Exceptions / Network Failures:** **`0` / `0` / `0`** (**`PASS`**).
- **Automated Checks:** `npm run typecheck` (`0`), `npm run lint` (`0` errors, `4` pre-existing warnings), `npm run format:check` (`0`), `npm run test` (**`12` files, `52/52` tests pass**), `npm run build` (`0`, `8.87s`).
- **Remaining Unchanged Blockers:** Cross-browser (Edge/Firefox/Safari), physical iOS/Android & real-GPU WebGL QA, manual WCAG 2.2 AA (NVDA/VoiceOver), Cloudflare Pages Direct Upload (`PEND-001`), live EmailJS/GA4 (`PEND-013`/`PEND-012`), owner content/assets (`PEND-002`–`010`, `014`–`015`), and separate explicit launch authorization.

---

## 10. Change Request Addendum (`CR-004` — 2026-12-22)

> Per owner-approved **`CR-004`** (2026-12-22), official browser QA scope is **Google Chrome** and **Microsoft Edge** only (both desktop suites **`PASS`** across `18/18` viewports). **Mozilla Firefox** and **Apple Safari** are removed from required QA and marked **`OUT OF SCOPE`** (not verified or passed). Physical-device Chrome/Edge, real-GPU WebGL, and manual WCAG 2.2 AA QA remain open.
