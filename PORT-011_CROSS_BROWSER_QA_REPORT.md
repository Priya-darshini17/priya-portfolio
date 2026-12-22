# PORT-011 CROSS-BROWSER COMPATIBILITY QA REPORT — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-PORT011-XBQA-001`  
**Phase:** `PORT-011` — Cross-Browser Compatibility QA  
**QA Date:** 2026-12-22  
**Environment:** Localhost only (`http://127.0.0.1:4178`, `vite preview` serving latest `dist/` after `QA-001` & `QA-002` fixes)  
**Privacy & Budget Compliance:** Localhost only; zero deployments, zero Cloudflare/GitHub actions, zero source code edits, zero paid tools or new dependencies installed.

---

## 1. Browser Coverage Summary

| Browser | Installed Version | Automation / Method | Overall Result | Notes |
|---|---|---|---|---|
| **Google Chrome** *(prior run, `PORT-011_LOCAL_BROWSER_QA_REPORT.md` §9)* | `159.0.8154.110` | CDP + SwiftShader ANGLE WebGL | **`PASS`** (`18/18` viewports, `0` errors) | Preserved from prior local QA run |
| **Microsoft Edge** | **`159.0.4402.72`** (`Edg/159.0.4402.72`) | CDP + SwiftShader ANGLE WebGL | **`PASS`** (`18/18` viewports, `0` errors) | Full 9-viewport EN & TA + functional, WebGL, SVG fallback, keyboard & network verification completed |
| **Mozilla Firefox** | **`144.0.2`** *(installed at `C:\Program Files\Mozilla Firefox\firefox.exe`)* | Direct WebDriver BiDi socket attempted (no `geckodriver` installed) | **`NOT VERIFIED`** | Direct BiDi socket did not accept connection without `geckodriver`; requires manual interactive Firefox QA on localhost |
| **Apple Safari** | Unavailable on Windows | N/A | **`NOT VERIFIED`** | Requires macOS / iOS device |

---

## 2. Microsoft Edge `159.0.4402.72` — Viewport & Bilingual Matrix

| Locale | Target Width | `window.innerWidth` | `scrollWidth` | Overflow (`px`) | Header Height | WebGL `<canvas>` | SVG Fallback | Result |
|---|---|---|---|---|---|---|---|---|
| **EN** | `320px` | `320px` | `320px` | `0px` | `73px` | `false` | `true` | **`PASS`** |
| **EN** | `375px` | `375px` | `375px` | `0px` | `73px` | `false` | `true` | **`PASS`** |
| **EN** | `390px` | `390px` | `390px` | `0px` | `73px` | `false` | `true` | **`PASS`** |
| **EN** | `640px` | `640px` | `625px` | `0px` | `73px` | `true` | `false` | **`PASS`** |
| **EN** | `768px` | `768px` | `753px` | `0px` | `73px` | `true` | `false` | **`PASS`** |
| **EN** | `900px` | `900px` | `885px` | `0px` | `73px` | `true` | `false` | **`PASS`** |
| **EN** | `1024px` | `1024px` | `1009px` | `0px` | `73px` | `true` | `false` | **`PASS`** |
| **EN** | `1280px` | `1280px` | `1265px` | `0px` | `73px` | `true` | `false` | **`PASS`** |
| **EN** | `1440px` | `1440px` | `1425px` | `0px` | `73px` | `true` | `false` | **`PASS`** |
| **TA** | `320px` | `320px` | `320px` | `0px` | `73px` | `false` | `true` | **`PASS`** |
| **TA** | `375px` | `375px` | `375px` | `0px` | `73px` | `false` | `true` | **`PASS`** |
| **TA** | `390px` | `390px` | `390px` | `0px` | `73px` | `false` | `true` | **`PASS`** |
| **TA** | `640px` | `640px` | `625px` | `0px` | `73px` | `true` | `false` | **`PASS`** |
| **TA** | `768px` | `768px` | `753px` | `0px` | `73px` | `true` | `false` | **`PASS`** |
| **TA** | `900px` | `900px` | `885px` | `0px` | `73px` | `true` | `false` | **`PASS`** |
| **TA** | `1024px` | `1024px` | `1009px` | `0px` | `73px` | `true` | `false` | **`PASS`** |
| **TA** | `1280px` | `1280px` | `1265px` | `0px` | `85px` | `true` | `false` | **`PASS`** |
| **TA** | `1440px` | `1440px` | `1425px` | `0px` | `85px` | `true` | `false` | **`PASS`** |

---

## 3. Microsoft Edge `159.0.4402.72` — Functional, WebGL, Keyboard & Console Results

| Test Case | Result | Measured Evidence |
|---|---|---|
| **Navigation & Section Anchors** | **`PASS`** | `9` live anchors resolved (`missingTargets: []`), `1` upcoming item (`Services`) safely `aria-disabled="true"`. |
| **Dark / Light Theme Switching & Reload Persistence** | **`PASS`** | `dark` → toggled to `light` → persisted as `light` after full `Page.reload`. |
| **English ↔ Tamil Switching & Reload Persistence** | **`PASS`** | Switched to `ta` (`document.title` updated to Tamil) → persisted `lang="ta"` across `Page.reload` → restored to `lang="en"`. |
| **Contact Form Validation & Safe Unconfigured Failure** | **`PASS`** | Empty submit produced `4` `[role="alert"]` errors and focused `#contact-full-name`; valid Unicode/Tamil submission (`பிரியதர்ஷினி Edge`) preserved input on safe unconfigured EmailJS failure (`failureAlertCount: 1`, zero email sent). |
| **WebGL Rendering & Reduced-Motion SVG Fallback** | **`PASS`** *(Software WebGL)* | Desktop `1280px` mounted WebGL `<canvas>` (`462×555 px`); Mobile (`320`–`390px`) and `MotionToggle` (`data-motion="reduced"`) cleanly removed `<canvas>` and rendered `HeroRibbonVisual` SVG fallback (`svgFallbackPresent: true`). |
| **Keyboard Navigation** | **`PASS`** *(Basic Tab Traversal)* | Sequential Tab traversal verified across interactive controls (`INPUT:contact-email` → `INPUT:contact-subject` → `TEXTAREA:contact-message` → `BUTTON:Retry`) without focus traps. |
| **Console Errors / Page Exceptions / Network Failures** | **`PASS`** | `0` console errors/warnings, `0` uncaught exceptions, `0` failed network requests; external origins strictly `https://fonts.googleapis.com` and `https://fonts.gstatic.com`. |
| **Defects Found in Edge** | **None (`0`)** | No defect screenshots required for Edge. |

---

## 4. Mozilla Firefox `144.0.2` — Status (`NOT VERIFIED`)

- **Observed:** Firefox `144.0.2` is installed locally at `C:\Program Files\Mozilla Firefox\firefox.exe`. Headless WebDriver BiDi direct connection (`--remote-debugging-port`) did not open a BiDi WebSocket without `geckodriver` (and installing external browser drivers was avoided to keep workspace/tooling untouched).
- **Result:** All Firefox checks (viewports, EN/TA, theme, locale, navigation, contact, WebGL/SVG fallback, keyboard, console/network) are strictly marked **`NOT VERIFIED`**.
- **Recommended Manual Verification:** Run `npm run preview` locally and open `http://localhost:4173` directly in Firefox `144.0.2` (Responsive Design Mode at `320`–`1440px`, EN & TA, Dark & Light, DevTools Console/Network, and real GPU WebGL).

---

## 5. Remaining Blockers

1. **Mozilla Firefox `144.0.2` Manual QA (`NOT VERIFIED`):** Requires manual interactive walkthrough in Firefox on localhost.
2. **Apple Safari & Physical iOS / Android Devices (`NOT VERIFIED`):** Unavailable on Windows desktop; requires real mobile/macOS devices.
3. **Real Hardware GPU WebGL & `webglcontextlost` Recovery (`NOT VERIFIED`):** Headless Chrome and Edge executed with SwiftShader ANGLE software WebGL.
4. **Manual WCAG 2.2 AA Assistive-Technology Audit (`NOT VERIFIED`):** Manual NVDA / VoiceOver screen-reader testing (EN & TA), 200%/400% zoom, and OS High Contrast mode.
5. **Pre-Launch Hosting, Content & Integration Gates (`BLOCKED`):** Cloudflare Pages Free Direct Upload (`PEND-001`/`CR-001`), `.pages.dev` SEO URL finalization (`ISS-010`), EmailJS (`PEND-013`), GA4 (`PEND-012`), owner content/assets (`PEND-002`–`010`, `014`–`015`), and separate explicit public launch authorization (`ACT-LAUNCH-01`).

---

## 6. Change Request Addendum (`CR-004` — 2026-12-22)

> **Historical Evidence Preserved:** Sections 1–5 above remain intact as originally recorded.
>
> Per owner-approved **`CR-004`** (2026-12-22), official required browser compatibility QA scope is revised to **Google Chrome** (`159.0.8154.110` — tested **`PASS`**) and **Microsoft Edge** (`159.0.4402.72` — tested **`PASS`**) only.
> - **Mozilla Firefox** and **Apple Safari** are removed from mandatory browser QA requirements and formally classified **`OUT OF SCOPE`** (not verified or passed).
> - **Remaining Open QA Requirements:** Physical-device responsive QA (Chrome/Edge mobile), real hardware GPU WebGL & `webglcontextlost` recovery QA, and manual WCAG 2.2 AA assistive-technology audit (NVDA / keyboard / 200–400% zoom / High Contrast).
