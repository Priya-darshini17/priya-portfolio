# CHANGELOG — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-CHANGELOG-001`  
**Format:** Reverse chronological  

---

## [0.13.5-CR-007] — 2026-12-22

### Changed (Owner-Approved Change Request `CR-007` — Governance & Launch Scope Only)
- **GA4 deferral:** `PEND-012` marked **`DEFERRED_POST_LAUNCH`**. No GA4 Measurement ID is requested or configured, no GA4 scripts load, and no analytics events are sent at initial launch. The existing consent-gated loader and Privacy Preference Centre are kept unchanged. GA4 can only come back through a separate approved CR.
- **Phased content publishing:** Initial launch is limited to the verified, owner-approved name/intro, skills & tools, education, contact information, confirmed services, and the profile photo if supplied. The Resume PDF, case studies/screenshots, certifications, hackathons/achievements, freelance details, additional experience, and social links are post-launch content. Empty states and `publicationApproved` safeguards are kept intact.
- Added `ISS-014` (inert analytics toggle while GA4 is deferred) and `ISS-015` (gating-condition inconsistency observation).
- Updated `DECISIONS.md`, `PROJECT_MASTER.md`, `PROJECT_STATE.md`, `REQUIREMENT_CHECKLIST.md`, `TASK_TRACKER.md`, `PROMPT_LOG.md`, `KNOWN_ISSUES.md`, `PORT-011_PRODUCTION_READINESS_REPORT.md`, `PORT-011_FINAL_LAUNCH_CHECKLIST.md`, and `PORT-011_OWNER_ACTION_REGISTER.md`. Zero source code, dependency, GitHub, Cloudflare, or deployment changes.

---

## [0.13.6-PEND-015-APPROVED] — 2026-12-22

### Approved (Owner Content Sign-Off — `PEND-015`)
- Recorded explicit owner approval of the final English and Tamil initial-launch portfolio content on `2026-12-22` (`PEND-015` → **`OWNER_APPROVED / CLOSED`**), preserving `PORT-011_BILINGUAL_FINAL_REVIEW.md` as the approved content baseline.
- Updated `PROJECT_STATE.md`, `REQUIREMENT_CHECKLIST.md`, `TASK_TRACKER.md`, `PORT-011_OWNER_ACTION_REGISTER.md`, `PORT-011_FINAL_LAUNCH_CHECKLIST.md`, and `PROMPT_LOG.md`. `PORT-011` approval and public launch remain separately gated; zero source/Git/Cloudflare changes made.

---

## [0.13.5-CR-007-CR-008] — 2026-12-22

### Changed (Owner-Approved Change Requests `CR-007` & `CR-008`)
- **`CR-007` (Phased Initial Launch & GA4 Deferral):** Marked `PEND-012` (GA4) as **`DEFERRED_POST_LAUNCH`** (zero GA4 Measurement ID/scripts/events at initial launch; existing consent/privacy controls preserved) and adopted phased content publishing (`PEND-002`, `PEND-004`–`010`, `PEND-014` marked `POST_LAUNCH`; dignified empty states & `publicationApproved` safeguards preserved).
- **`CR-008` (Direct Email Contact for Initial Launch):** Replaced the EmailJS-dependent form in `src/sections/ContactSection.tsx` with a direct, accessible `mailto:priyadarshini172005@gmail.com` contact card (Mail icon, EN/TA `Email Me` / `மின்னஞ்சல் அனுப்பு`, Copy Email button, zero EmailJS calls, zero phone exposure). Marked `PEND-013` (EmailJS) as **`DEFERRED_POST_LAUNCH`** (not completed or verified); preserved `@emailjs/browser` dependency and historical EmailJS utilities/evidence untouched.
- Updated `src/sections/index.ts`, `src/test/contact.test.tsx`, `src/test/integration.test.tsx`, and all 11 governance & `PORT-011` launch documents. Zero public deployment or Git commits performed.

---

## [0.13.4-CR-006] — 2026-12-22

### Changed (Owner-Approved Change Request `CR-006` — Governance & Accessibility Scope Only)
- **`CR-006` (Simplified Accessibility & Production Readiness Scope):** Retained automated accessibility checks, basic keyboard navigation, visible focus indicators, color contrast checks, semantic HTML/heading hierarchy, form labels/accessible names/validation feedback, and reduced-motion support (existing accessibility implementation preserved unchanged). Removed manual NVDA screen-reader audit, manual 200%/400% zoom audit, Windows High Contrast manual audit, and formal enterprise-level WCAG 2.2 AA certification from mandatory project requirements and classified them **`OUT OF SCOPE`** (not `PASS`/`VERIFIED`; no WCAG 2.2 AA compliance or certification claimed).
- Updated `DECISIONS.md`, `PROJECT_STATE.md`, `REQUIREMENT_CHECKLIST.md`, `TASK_TRACKER.md`, `PROMPT_LOG.md`, `PORT-011_PRODUCTION_READINESS_REPORT.md`, `PORT-011_FINAL_LAUNCH_CHECKLIST.md`, and `PORT-011_OWNER_ACTION_REGISTER.md` while preserving all historical accessibility findings and evidence. Zero source code or deployment changes.

---

## [0.13.3-CR-005] — 2026-12-22

### Changed (Owner-Approved Change Request `CR-005` — Governance & QA Scope Only)
- **`CR-005` (Simplified Device & Hardware QA Scope):** Retained Google Chrome & Microsoft Edge desktop QA, automated responsive viewport testing (`320px`–`1440px`), software-rendered WebGL + SVG fallback testing, and automated functional/build verification. Removed physical Android/iOS device testing, USB debugging/ADB setup, real hardware GPU/WebGL verification, and physical-device browser testing from mandatory requirements and classified them **`OUT OF SCOPE`** (not verified or passed).
- Preserved all historical QA reports and prior `NOT VERIFIED` evidence; updated `DECISIONS.md`, `PROJECT_STATE.md`, `REQUIREMENT_CHECKLIST.md`, `TASK_TRACKER.md`, `PROMPT_LOG.md`, `PORT-011_PRODUCTION_READINESS_REPORT.md`, `PORT-011_FINAL_LAUNCH_CHECKLIST.md`, and `PORT-011_OWNER_ACTION_REGISTER.md`. Zero source code or deployment changes.

---

## [0.13.2-CR-004] — 2026-12-22

### Changed (Owner-Approved Change Request `CR-004` — Governance & QA Scope Only)
- **`CR-004` (Reduced Cross-Browser QA Scope):** Updated official browser compatibility testing requirements to **Google Chrome** (tested `PASS`) and **Microsoft Edge** (tested `PASS`). Removed **Mozilla Firefox** and **Apple Safari** from mandatory QA requirements and explicitly marked them **`OUT OF SCOPE`** (not verified or passed).
- Preserved all historical QA reports (`PORT-007`–`PORT-011`) and appended dated `CR-004` addenda to `PORT-011_CROSS_BROWSER_QA_REPORT.md` and `PORT-011_LOCAL_BROWSER_QA_REPORT.md`, plus updated `DECISIONS.md`, `PROJECT_STATE.md`, `REQUIREMENT_CHECKLIST.md`, `TASK_TRACKER.md`, `PROMPT_LOG.md`, `PORT-011_PRODUCTION_READINESS_REPORT.md`, `PORT-011_FINAL_LAUNCH_CHECKLIST.md`, and `PORT-011_OWNER_ACTION_REGISTER.md`. Zero source code or deployment changes.

---

## [0.13.1-PORT-011-QA] — 2026-12-22

### Fixed (Owner-Approved Local Browser QA Defects Only: `QA-001`, `QA-002`)
- **`QA-001` (`src/sections/Header.tsx`):** Allowed balanced `flex-wrap` with `min-h-[72px] py-2` on desktop `<nav>` for Tamil (`locale === 'ta'`) while keeping English single-row `h-[72px] flex-nowrap`, eliminating `+110px` (`1280px`) and `+23px` (`1440px`) Tamil horizontal overflow without hiding, removing, or truncating any label.
- **`QA-002` (`src/components/Container.tsx`, `src/sections/Header.tsx`, `src/styles/tokens.css`):** Tightened mobile container padding (`px-4`), mobile header gaps (`gap-2` / `gap-1.5`), and fluid Tamil heading clamps (`--text-display`, `--text-h1`, `--text-h2` under `[lang='ta']`), eliminating `320px` viewport expansion (`332px` EN / `367px` TA → `320px` / `320px`, `0px` overflow).

### Verified
- Re-verified `typecheck` (`0`), `lint` (`0` errors), `format:check` (`0`), `test` (`12` files, `52/52` pass), `build` (`0`), and all `18/18` Chrome `159.0.8154.110` viewport checks (`320px`–`1440px`, EN & TA) with `0px` overflow and `0` console/network errors. Updated `PORT-011_LOCAL_BROWSER_QA_REPORT.md`, `PROMPT_LOG.md`, and `PROJECT_STATE.md`.

---

## [0.13.0-CR-001] — 2026-12-21

### Changed (Owner-Approved Change Requests `CR-001`–`CR-003` — Governance & Docs Only)
- **`CR-001` (Zero-Budget Hosting):** Revised approved initial hosting to **Cloudflare Pages Free plan** (`https://<approved-project-name>.pages.dev`) using **Direct Upload** of the Vite `dist/` build output, keeping the GitHub repository **PRIVATE** and unconnected for deployment at this stage. Documented that Direct Upload cannot later be converted into Git integration (`ISS-013`).
- **`CR-002` (Paid Domain Removed / Free SEO Retained):** Marked paid domain registration (`priyadarshini.design`), registrar selection, custom-domain DNS/HTTPS, and domain budgets (`PEND-011`) as **`NOT_REQUIRED`**. Retained and adapted all free SEO features to use the confirmed `.pages.dev` URL once established.
- **`CR-003` (Strict `$0` Policy):** Prohibited paid hosting, paid domains, paid SEO tools, paid add-ons, and chargeable trials unless separately approved by the owner.
- Updated `DECISIONS.md`, `PROJECT_MASTER.md`, `PROJECT_STATE.md`, `REQUIREMENT_CHECKLIST.md`, `TASK_TRACKER.md`, `KNOWN_ISSUES.md`, `PROMPT_LOG.md`, `PORT-010_SEO_AUDIT_REPORT.md`, and `PORT-011` readiness/deployment/checklist/owner-action reports. Zero source code, workflow, dependency, visibility, or deployment changes made.

---

## [0.12.0-PORT-011] — 2026-12-21

### Added
- Created `PORT-011_PRODUCTION_READINESS_REPORT.md` (10 separate readiness classifications), `PORT-011_DEPLOYMENT_READINESS_REPORT.md`, `PORT-011_SECURITY_AND_PRIVACY_REPORT.md`, `PORT-011_BACKUP_AND_ROLLBACK_PLAN.md`, `PORT-011_FINAL_LAUNCH_CHECKLIST.md`, and `PORT-011_OWNER_ACTION_REGISTER.md`.

### Updated
- Recorded owner `CONDITIONALLY APPROVED` status for `PORT-010` and updated `PROJECT_MASTER.md`, `PROJECT_STATE.md`, `TASK_TRACKER.md`, `PROMPT_LOG.md`, `REQUIREMENT_CHECKLIST.md`, and `KNOWN_ISSUES.md` (added `ISS-012` for initial Git baseline commit/remote pending `PEND-001`).
- Re-verified full automated check suite (`typecheck`, `lint`, `format:check`, `12` files / `52/52` tests, `build`, `npm audit` `0` vulnerabilities, `0` secrets, `0` phone numbers). Zero architecture changes; zero public deployment.

---

## [0.11.0-PORT-010] — 2026-12-21

### Added
- Added technical SEO & social preview metadata to `index.html` (Open Graph, Twitter/X card, `author`, `robots`, dark/light `theme-color`, and strictly owner-confirmed Schema.org `Person` JSON-LD while intentionally omitting unpurchased canonical URLs and invalid `hreflang` links).
- Created `public/og-preview.svg` (`1200×630` PK personal-brand preview), `public/robots.txt`, and `public/404.html`.
- Added dynamic bilingual `meta.title` and `meta.description` switching in `src/locales/en.ts`, `src/locales/ta.ts`, and `src/features/locale/LocaleProvider.tsx`.
- Added `src/test/seo.test.tsx` (`3` SEO/metadata tests; full suite now `12` test files, `52/52` passing).
- Created `PORT-010_SEO_AUDIT_REPORT.md`, `PORT-010_ACCESSIBILITY_AUDIT_REPORT.md`, `PORT-010_PERFORMANCE_AUDIT_REPORT.md`, `PORT-010_REMEDIATION_REGISTER.md`, and `PORT-010_PRODUCTION_QUALITY_REPORT.md`.

### Fixed
- Fixed Desktop `Header.tsx` nav-wrap layout shift detected by real Lighthouse `13.9.1` audit (`h-[72px]` + `flex-nowrap whitespace-nowrap px-2 gap-0.5`), reducing Desktop CLS from `0.252` to `0.001` and lifting Desktop Performance from `87` to `100/100`.

### Updated
- Recorded owner `CONDITIONALLY APPROVED` status for `PORT-009` and updated `PROJECT_MASTER.md`, `PROJECT_STATE.md`, `TASK_TRACKER.md`, `PROMPT_LOG.md`, `REQUIREMENT_CHECKLIST.md`, and `KNOWN_ISSUES.md` (retaining all external & manual pre-production blockers).

---

## [0.10.0-PORT-009] — 2026-12-21

### Added
- Added `src/test/integration.test.tsx` (`5` cross-feature integration tests covering OS theme/motion detection, EN↔TA reload restoration, `status: 'pending'` project gating, Privacy Reject/Customize + Contact form independence, and zero PII in GA4 `dataLayer`) — bringing full suite to `11` test files, `49/49` passing tests.
- Created `PORT-009_FUNCTIONALITY_TEST_REPORT.md`, `PORT-009_INTEGRATION_TEST_REPORT.md`, `PORT-009_REGRESSION_TEST_REPORT.md`, and `PORT-009_DEFECT_REGISTER.md`.

### Updated
- Recorded owner `CONDITIONALLY APPROVED` status for `PORT-008` (retaining live visual, physical-device, cross-browser/WebGL, and full WCAG 2.2 AA audit gates) and updated `PROJECT_MASTER.md`, `PROJECT_STATE.md`, `TASK_TRACKER.md`, `PROMPT_LOG.md`, `REQUIREMENT_CHECKLIST.md`, and `KNOWN_ISSUES.md`.
- Confirmed zero architecture/scope changes, zero newly discovered defects, `0` audit vulnerabilities, `0` secrets, and `0` phone leaks.

---

## [0.9.0-PORT-008] — 2026-12-21

### Added
- Implemented accessible, motion-aware `src/components/BackToTop.tsx` (`D-039`, auto-lifting above consent banner so floating elements never overlap) with EN/TA labels (`Back to top` / `மேலே செல்லவும்`).
- Added `src/test/responsive.test.tsx` (`4` tests; `44/44` total passing tests across `10` files).
- Created `PORT-008_RESPONSIVE_AUDIT_REPORT.md`, `PORT-008_CROSS_DEVICE_QA_REPORT.md`, and `PORT-008_ACCESSIBILITY_AUDIT_REPORT.md`.

### Fixed & Optimized
- Compacted `Header.tsx` brand text below `420px` (while preserving `PkMonogram`, `aria-label`, and full name in mobile drawer) to prevent `320px` overflow in EN and TA.
- Added `section[id] { scroll-margin-top: 5.5rem; }`, reduced-motion-safe smooth scrolling, and `overflow-wrap: break-word` for headings/prose in `src/styles/index.css`.
- Updated `Badge.tsx` (`whitespace-normal max-w-full`), `HeroSection.tsx` (full-width mobile primary CTAs), `ContactSection.tsx` (stacked email + Copy below `420px`), and `App.tsx` (footer bottom clearance when consent banner is visible).

### Updated
- Recorded explicit owner approval of `PORT-007` (`APPROVED` with retained live WebGL QA gates) and updated `PROJECT_MASTER.md`, `PROJECT_STATE.md`, `TASK_TRACKER.md`, `PROMPT_LOG.md`, and `REQUIREMENT_CHECKLIST.md`.

---

## [0.8.0-PORT-007] — 2026-12-21

### Added
- Installed `three@0.188.0` and `@types/three@0.187.0` (`0 vulnerabilities` in `npm audit`, 280 packages audited).
- Implemented `src/features/hero3d/capabilities.ts` (WebGL, `saveData`, reduced-motion, and responsive tier gating), `src/features/hero3d/Hero3dErrorBoundary.tsx`, `src/features/hero3d/RibbonScene.tsx` (procedural Three.js flowing ribbon with in-place Dark/Light adaptation, damped pointer-fine response, offscreen/hidden pausing, `webglcontextlost` recovery, and full GPU disposal), and `src/features/hero3d/HeroRibbonStage.tsx` (lazy `React.lazy` loader preserving `HeroRibbonVisual.tsx` SVG fallback).
- Added `src/test/hero3d.test.tsx` (`5` tests; `40/40` total passing tests across `9` files).
- Created `PORT-007_IMPLEMENTATION_SPECIFICATION.md` and `PORT-007_PERFORMANCE_AND_MOTION_REPORT.md`.

### Updated
- Wired `HeroRibbonStage` into `src/sections/HeroSection.tsx` without altering layout, typography, or CTAs.
- Recorded explicit owner approval of `PORT-006` (`APPROVED` with retained EmailJS/GA4/WCAG blockers) and updated `DEPENDENCY_REGISTER.md`, `PROJECT_MASTER.md`, `PROJECT_STATE.md`, `TASK_TRACKER.md`, `PROMPT_LOG.md`, and `REQUIREMENT_CHECKLIST.md`.

---

## [0.7.0-PORT-006] — 2026-12-21

### Added
- Installed `@emailjs/browser@5.0.3` (`0 vulnerabilities` in `npm audit`, 272 packages audited).
- Implemented `src/utils/contactValidation.ts` (4 required fields, Unicode/Tamil name support, email syntax check, 20–2,000 char message validation without truncation, honeypot detection) and `src/utils/rateLimit.ts` (best-effort browser-side 3/10-min sliding window storing numeric timestamps only).
- Implemented `src/features/contact/emailjsService.ts` (owner-notification-only EmailJS boundary, zero personal logging, safe missing-config handling) and `src/sections/ContactSection.tsx` (split-screen layout, copyable public email, live char counter, focus management, loading/duplicate-submit lock, confirmed-success reset, failure input preservation & inline retry).
- Implemented `src/features/privacy/PrivacyProvider.tsx`, `src/features/privacy/ga4.ts` (consent-gated GA4 loader with withdrawal disable), and `src/components/PrivacyPreferenceCentre.tsx` (bilingual banner + modal supporting Accept All, Reject Non-Essential, Customise, Withdraw Consent, re-openable from footer).
- Added `src/test/contact.test.tsx` (`7` tests) and `src/test/privacy.test.tsx` (`2` tests) — `35/35` total passing tests across `8` files.
- Created `PORT-006_IMPLEMENTATION_SPECIFICATION.md` and `PORT-006_INTEGRATION_GUIDE.md`.

### Updated
- Extended `src/locales/en.ts` and `src/locales/ta.ts` with complete compile-time-verified bilingual Contact & Privacy copy.
- Enabled live `#contact` anchor in `Header.tsx` and `Let's Collaborate` / `Contact Me` in `App.tsx` / `HeroSection.tsx`.
- Recorded explicit owner approval of `PORT-005` (`APPROVED`) and updated `DEPENDENCY_REGISTER.md`, `PROJECT_MASTER.md`, `PROJECT_STATE.md`, `TASK_TRACKER.md`, `PROMPT_LOG.md`, and `REQUIREMENT_CHECKLIST.md`.

---

## [0.6.0-PORT-005] — 2026-12-21

### Added
- Created typed showcase content models (`src/types/showcase.ts`), safe HTTP(S) URL validator (`src/utils/url.ts`), and empty owner-approved registries (`src/data/showcase.ts`) honoring strict zero-fabrication policy (`D-064`, `D-093`).
- Implemented `src/components/CaseStudyPanel.tsx` supporting all 16 optional case-study sections and individual contribution distinction.
- Implemented `src/sections/ProjectsSection.tsx` (editorial grid, functional category filtering, live result count, expandable cards, unapproved-draft exclusion, and dignified empty states).
- Implemented `src/sections/CertificationsAchievementsSection.tsx` (credential-ID privacy gating, participation vs. award distinction, and dignified empty states).
- Implemented `src/sections/FreelanceSection.tsx` (confirmed positioning across 6 service categories, client confidentiality protection, and dignified empty states).
- Added `src/test/showcase.test.tsx` (`4` comprehensive test groups; `26/26` total passing tests across `6` files).
- Created `PORT-005_IMPLEMENTATION_SPECIFICATION.md` and `PORT-005_CONTENT_INVENTORY.md`.

### Updated
- Extended `src/locales/en.ts` and `src/locales/ta.ts` with compile-time-verified bilingual UI copy for all `PORT-005` sections.
- Enabled live `#projects`, `#certifications`, `#freelance` links in `Header.tsx` and `View My Work` (`projectsAvailable`) in `HeroSection.tsx` / `App.tsx`.
- Recorded explicit owner approval of `PORT-004` (`APPROVED`) and updated `PROJECT_MASTER.md`, `PROJECT_STATE.md`, `TASK_TRACKER.md`, `PROMPT_LOG.md`, and `REQUIREMENT_CHECKLIST.md`.

---

## [0.5.0-PORT-004] — 2026-12-21

### Added
- Implemented core portfolio sections reusing `PORT-003` design tokens and primitives (zero new dependencies):
  - `src/sections/Header.tsx` (sticky navigation with all 10 approved section items, active scroll-spy, safe disabled states for upcoming sections, EN/TA/Theme/Motion controls, and `Esc`-dismissible mobile menu).
  - `src/sections/HeroSection.tsx` & `src/components/HeroRibbonVisual.tsx` (split 7/5 layout, approved title & tagline, 2 primary + 3 secondary CTAs with safe pending/upcoming handling, and static editorial SVG ribbon fallback preserving `PORT-007` 3D proportions).
  - `src/sections/AboutSection.tsx` (strictly confirmed factual content + branded PK portrait fallback awaiting `PEND-003`).
  - `src/sections/SkillsSection.tsx` (strictly the 3 approved groups and 8 confirmed skills — zero unconfirmed skills or invented percentages).
  - `src/sections/ExperienceSection.tsx` (vertical timeline architecture with dignified empty state awaiting `PEND-014`).
  - `src/sections/EducationSection.tsx` (confirmed B.Tech AI & DS, SMVEC, 2027, Currently Studying).
- Added compile-time type-checked bilingual dictionaries (`src/locales/en.ts`, `src/locales/ta.ts`, `src/locales/index.ts`), `src/hooks/useActiveSection.ts`, and `src/components/MotionToggle.tsx`.
- Added `src/test/core-portfolio.test.tsx` (`6` tests; `22/22` total passing tests across `5` files).
- Created `CORE_PORTFOLIO_SPECIFICATION.md`.

### Updated
- Recorded explicit owner approval of `PORT-003` (`APPROVED`) and updated `PROJECT_MASTER.md`, `PROJECT_STATE.md`, `TASK_TRACKER.md`, `PROMPT_LOG.md`, and `REQUIREMENT_CHECKLIST.md`.

---

## [0.4.0-PORT-003] — 2026-12-21

### Added
- Installed `lucide-react@1.94.0` (`0 vulnerabilities` in `npm audit`; `three` intentionally deferred).
- Implemented complete semantic Dark (*Obsidian Atelier*) and Light (*Alabaster Editorial*) CSS token system, spacing (`4px`/`8px`), `1280px` container, typography utilities, and `[lang="ta"]` Tamil safeguards in `src/styles/tokens.css` & `src/styles/index.css`.
- Added OFL-1.1 Google Fonts preconnect/stylesheet (`Instrument Serif`, `Plus Jakarta Sans`, `Noto Serif Tamil`, `Noto Sans Tamil`), zero-flash theme/locale/motion pre-paint script, and vector PK monogram favicon (`public/favicon.svg`) in `index.html`.
- Implemented `ThemeProvider`, `LocaleProvider`, and `MotionProvider` in `src/features/`.
- Built 17 reusable foundational UI primitives (`PkMonogram`, `Button`, `IconButton`, `Container`, `SectionHeading`, `Divider`, `Card`, `Badge`, `TextLink`, `FormField`, `Input`, `Textarea`, `Select`, `ThemeToggle`, `LanguageToggle`, `VisuallyHidden`, `LoadingIndicator`) exported via `src/components/index.ts`.
- Added 3 test suites (`src/test/contrast.test.ts`, `src/test/providers.test.tsx`, `src/test/components.test.tsx`) achieving `16/16` passing tests across `4` files.
- Created `DESIGN_SYSTEM.md`, `COMPONENT_LIBRARY.md`, `TYPOGRAPHY_GUIDE.md`, and `THEME_SPECIFICATION.md`.

### Updated
- Recorded explicit owner approval of `PORT-002` and `AD-001`–`AD-009` (`APPROVED`) across `DECISIONS.md`, `PROJECT_MASTER.md`, `PROJECT_STATE.md`, `TASK_TRACKER.md`, and `PROMPT_LOG.md`.
- Updated `DEPENDENCY_REGISTER.md` and `REQUIREMENT_CHECKLIST.md`.

---

## [0.3.0-PORT-002] — 2026-12-21

### Added
- Established `PORT-002` technical foundation scaffold (Static React `19.3.1`, Vite `6.4.6`, TypeScript `5.8.3` strict, Tailwind CSS `4.3.5`, Vitest `5.1.2`, Testing Library, ESLint `9.39.5`, Prettier `3.10.3`) with single authoritative `package-lock.json`.
- Created approved design token foundation (`src/styles/tokens.css`, `src/styles/index.css`) preserving `DD-001`–`DD-006` color, spacing, `1280px` container, and `[lang="ta"]` typographic rules.
- Created typed public environment configuration (`src/config/env.ts`, `src/vite-env.d.ts`, `.env.example`), `.gitignore`, zero-flash theme initialization in `index.html`, minimal build/smoke-test entry (`src/app/App.tsx`, `src/main.tsx`), and technical smoke test (`src/test/smoke.test.tsx`).
- Created GitHub Actions CI validation workflow (`.github/workflows/ci.yml`) and gated GitHub Pages deployment workflow (`.github/workflows/deploy.yml`).
- Authored `ARCHITECTURE.md` (with `AD-001`–`AD-009`), `TECH_STACK.md`, and `DEPENDENCY_REGISTER.md`.
- Initialized local Git repository on `main` (no remote push or public deployment performed).

### Fixed & Verified
- Upgraded `vitest` to `5.1.2`, remediating 3 initial audit advisories (`tinypool` critical, `@vitest/mocker` moderate) to `0 vulnerabilities`.
- Verified `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run test` (`3/3` pass), `npm run build` (`733ms`), and `npm audit` (`0 vulnerabilities`).

### Updated
- Recorded explicit owner approval of `PORT-001` and `DD-001`–`DD-012` (`APPROVED`) across `DECISIONS.md`, `DESIGN_DIRECTION.md`, `PROJECT_MASTER.md`, `PROJECT_STATE.md`, `TASK_TRACKER.md`, and `PROMPT_LOG.md`.
- Documented verified GitHub Pages private-repo plan requirements (`ISS-001` / `PEND-001` marked `BLOCKED` pending owner confirmation), `ISS-008`, and `ISS-009`.

---

## [0.2.0-PORT-001] — 2026-12-21

### Added
- Created complete `PORT-001` Design Research & Creative Direction deliverable suite (4 files):
  - `DESIGN_REFERENCE_ANALYSIS.md` (verified analysis of 10 primary + 1 supplementary real reference websites across categories `A`–`J`)
  - `DESIGN_DIRECTION.md` (brand visual strategy, dark/light & emerald palette, EN/TA typography, spacing/grid/borders/iconography, bilingual & performance-aware direction, and proposed Design Decision Register `DD-001`–`DD-012`)
  - `UI_UX_STRATEGY.md` (10-section IA & UX strategy with pending/empty states, 21-component × 8-state interaction matrix, content-driven responsive strategy, and WCAG 2.2 AA & motion strategy)
  - `VISUAL_HIERARCHY.md` (Hero experience specification, 5-CTA hierarchy, flowing 3D ribbon + reduced-motion/static fallbacks, and fluid EN/TA typographic scale)
- Added `ISS-007` (Tamil text expansion & vertical diacritic clipping risk and design mitigation) to `KNOWN_ISSUES.md`.

### Updated
- Recorded explicit owner approval of `PORT-000` (`APPROVED`) across `PROJECT_MASTER.md`, `PROJECT_STATE.md`, `TASK_TRACKER.md`, and `PROMPT_LOG.md`.
- Updated `PROJECT_STATE.md`, `TASK_TRACKER.md`, `PROMPT_LOG.md`, and `REQUIREMENT_CHECKLIST.md` for `PORT-001` execution and `PORT-002` gating.
- Kept `DECISIONS.md` unchanged (all `DD-001`–`DD-012` remain `PROPOSED` awaiting explicit owner approval).

---

## [0.1.0-PORT-000] — 2026-12-21

### Added
- Created complete `PORT-000` governance documentation suite (11 files):
  - `PROJECT_MASTER.md`
  - `PROJECT_STATE.md`
  - `OWNER_PROFILE.md`
  - `CONTENT_INVENTORY.md`
  - `ASSET_INVENTORY.md`
  - `DECISIONS.md` (consolidated all 100 discovery decisions `D-001`–`D-100` and 5 conflict resolutions `CONF-001`–`CONF-005`)
  - `REQUIREMENT_CHECKLIST.md` (`REQ-001`–`REQ-025`)
  - `TASK_TRACKER.md`
  - `PROMPT_LOG.md` (logged `PORT-000`)
  - `KNOWN_ISSUES.md` (`ISS-001`–`ISS-006`)
  - `CHANGELOG.md`
- Registered 15 `PENDING` owner/infrastructure items (`PEND-001`–`PEND-015`) with strict no-invention and individual owner publication approval gates.

### Governance & Verification
- Confirmed zero website implementation files created and `PORT-001` remains locked pending explicit owner approval.
- Confirmed owner private phone number is strictly excluded from all project files.
