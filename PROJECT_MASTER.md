# PROJECT MASTER SPECIFICATION — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-MASTER-001`  
**Phase:** `PORT-000`–`PORT-007` (`APPROVED`), `PORT-008`–`PORT-010` (`CONDITIONALLY APPROVED`), `PORT-011` (`OWNER_APPROVED / APPROVED`, `2026-12-22`), `PORT-012`–`PORT-016` (`VERIFIED`) → `PORT-017` (Final Owner Approval Recording & Governance Closure)  
**Status:** `PORT-011 OWNER_APPROVED / APPROVED (2026-12-22); PEND-001 PENDING; ACT-LAUNCH-01 NOT_AUTHORIZED`  
**Last Updated:** 2026-12-22  
**Owner:** Priyadarshini K.  

---

## 1. Executive Summary

This document is the authoritative master specification for the **Priyadarshini K. Premium Portfolio Website**. It consolidates all 100 discovery decisions (`D-001` through `D-100`) into an internally consistent, traceable baseline prior to architecture scaffolding or implementation.

- **Portfolio Owner:** Priyadarshini K.
- **Professional Positioning:** Creative UI/UX Designer & Frontend Developer
- **Tagline:** *Designing meaningful digital experiences.*
- **Location:** Puducherry, India
- **Availability:** Open to freelance and full-time opportunities, including remote opportunities
- **Brand Concept:** PK monogram, Hybrid Futuristic + Editorial design, Emerald accent, adaptive dark/light theme, editorial + modern sans-serif typography, smooth cinematic animations
- **Languages:** Bilingual — English (default) and Tamil

> **Phase Boundary:** `PORT-000` is strictly limited to discovery consolidation and governance documentation. No application code, scaffolding, or `PORT-001` execution has started.

---

## 2. Source-of-Truth & Governance Hierarchy

All project decisions, specifications, and conflict resolutions follow this strict priority order (`D-095`):

1. **Priority 1:** Explicit owner-approved decisions and corrections.
2. **Priority 2:** Previously approved project architecture and design decisions.
3. **Priority 3:** Confirmed discovery information.
4. **Priority 4:** Existing project documentation.

### Non-Negotiable Governance Rules
- **No Invention (`D-064`):** Never invent personal information, projects, achievements, qualifications, URLs, client details, or technical experience. Record all missing data as `PENDING`.
- **No Fictional Placeholders in Production (`D-064`):** Do not insert fictional placeholder content that could accidentally be published.
- **Individual Content Approval Gate (`D-093`):** Every personal content item (profile photos, resume, projects, screenshots, case studies, certificates, achievements, freelance work, social URLs) requires individual explicit owner approval prior to publication. Unapproved content must remain unpublished.
- **Private Data Exclusion (`D-007`):** Owner phone number is strictly private and must never be published in code, metadata, or public documentation.
- **Asset Preservation (`D-094`):** Preserve all original owner-supplied assets untouched; create optimized web copies separately.
- **Architecture Lock (`D-074`):** Do not introduce Next.js, Vercel, a backend server, or alternative hosting without a documented change request and explicit owner approval.
- **Phased Initial Launch & GA4 Deferral (`CR-007`, 2026-12-22):** GA4 is deferred from the initial launch (`PEND-012` = `DEFERRED_POST_LAUNCH`; no Measurement ID, no GA4 script, no analytics events; consent/privacy controls kept). Initial launch publishes only verified, owner-approved name/intro, skills & tools, education, contact information, confirmed services, and the profile photo if supplied. The Resume PDF, case studies/screenshots, certifications, hackathons/achievements, freelance details, additional experience, and social links are post-launch content behind the existing empty states and publication gating.

---

## 3. Brand Identity & Design System Direction

| Attribute | Approved Specification | Decision ID |
|---|---|---|
| Brand Mark | PK monogram (header mark & custom favicon) | `D-008`, `D-041` |
| Aesthetic Style | Hybrid Futuristic + Editorial | `D-009` |
| Primary Accent | Emerald accent | `D-010` |
| Theme Support | Adaptive dark & light themes; follow system preference initially; manual switch; persisted; zero theme flash | `D-011`–`D-015` |
| Typography | Editorial display font paired with modern sans-serif UI/body font | `D-016` |
| Languages | English (default) and Tamil; top-nav switcher; persisted preference; full approved content translated | `D-017`–`D-021` |
| Motion & 3D | Balanced smooth cinematic animations, manual animation controls, `prefers-reduced-motion` support, optimized 3D assets with fallbacks | `D-050`–`D-052` |

---

## 4. Information Architecture & Website Experience

### 4.1 Hero Experience (`D-023`–`D-027`)
- **Style:** Immersive futuristic hero with a flowing 3D ribbon.
- **Layout:** Left-side editorial text block and right-side 3D visual (responsively adapted for tablet and mobile).
- **Primary CTAs (2):** `View My Work`, `Let's Collaborate`.
- **Secondary CTAs (3):** `Download Resume`, `Explore My Skills`, `Contact Me`.

### 4.2 Approved Website Sections (10 Sections) (`D-028`–`D-037`)
1. **Home** — Immersive hero and primary navigation entry.
2. **About Me** — Owner narrative, positioning, location, and availability.
3. **Skills** — Confirmed Design, Frontend, and Development Tools.
4. **Services** — 8 confirmed services displayed as premium service cards (`D-046`).
5. **Projects / Case Studies** — 3–5 projects with expandable project cards (`D-044`) and category filtering (`D-045`).
6. **Experience** — Professional experience timeline (`D-047`).
7. **Education** — Confirmed B.Tech academic record (`D-056`).
8. **Certifications & Achievements** — Structured showcase (items `PENDING` owner submission and approval).
9. **Freelance Work** — UI/UX and frontend freelance showcase for individual and organizational clients (details `PENDING` owner submission and client publication permissions).
10. **Contact** — Split-screen contact section (`D-048`) with EmailJS-powered bilingual form and public contact details.

### 4.3 Cross-Cutting UX Features (`D-038`–`D-049`)
- Sticky top navigation bar with language switcher and theme toggle.
- PK monogram favicon.
- Premium branded loading experience.
- Premium personal-brand social sharing preview (Open Graph / Twitter cards).
- Back-to-top button.
- Minimal premium footer with personal copyright notice (`D-022`, `D-040`).
- Custom branded loading, error, and empty states (`D-049`).

---

## 5. Approved Technical Architecture & Infrastructure

| Layer | Approved Technology / Policy | Decision ID |
|---|---|---|
| Frontend Framework | Static React application | `D-065` |
| Build Tool | Vite | `D-066` |
| Language | TypeScript | `D-067` |
| Styling | Tailwind CSS | `D-068` |
| Version Control | Git and GitHub (`Priya-darshini17/priya-portfolio`, Private repository; `main` baseline `3639003` pushed; not connected for deployment) | `D-069`, `D-072`, `CR-001` |
| Hosting | **Cloudflare Pages Free plan** (owner-confirmed proposed project `priyadarshini-portfolio` → `https://priyadarshini-portfolio.pages.dev`; `₹0`; PREPARATION ONLY; supersedes `D-070` GitHub Pages) | `CR-001`, `CR-003` *(historical: `D-070`)* |
| Deployment Method | **Cloudflare Pages Direct Upload** of Vite `dist/` output (no GitHub deployment connection; supersedes `D-071` for initial launch) | `CR-001` *(historical: `D-071`)* |
| Domain & Cost Policy | **Zero-budget (`$0`)** — paid custom domain (`priyadarshini.design`) & paid services **`NOT_REQUIRED` / Prohibited** | `CR-002`, `CR-003` |
| Contact Method | **Direct Email (`mailto:priyadarshini172005@gmail.com`)** for initial launch (`CR-008`); EmailJS form (`D-075`–`D-080`, `PEND-013`) **`DEFERRED_POST_LAUNCH`** | `CR-008` *(historical: `D-075`)* |
| Analytics | **Zero analytics for initial launch** — Google Analytics 4 (`PEND-012`) **`DEFERRED_POST_LAUNCH`** (`CR-007`); existing Privacy Preference Centre preserved | `CR-007` *(historical: `D-082`–`D-084`)* |
| Content Publishing | **Phased Launch (`CR-007`):** Initial launch includes verified identity, skills, education, approved contact, confirmed services & optional profile photo; Resume, Projects, Certs, Achievements, Freelance, Experience & Social URLs **`DEFERRED_POST_LAUNCH`** | `CR-007`, `D-064`, `D-093` |
| Ownership & Access | Priyadarshini K. owns all infrastructure & assets; developer access is authorized collaborator only | `D-073` |

> **Zero-Budget Hosting & Direct Upload Policy (`CR-001`–`CR-003`):** Hosting is revised to **Cloudflare Pages Free** via **Direct Upload** of `dist/`, eliminating the private-repo GitHub Pages billing blocker (`ISS-001`) while keeping the GitHub repository private. Direct Upload cannot later be converted into Git integration (future automated Git deployment would require a separate Cloudflare Pages project and approved Change Request). Paid hosting, paid domains, paid SEO tools, and paid add-ons are strictly prohibited.

---

## 6. Functional & Quality Requirements Summary

- **Bilingual (EN/TA):** Full translation of approved content, UI, validation errors, notifications, metadata, and privacy centre (`D-017`–`D-021`, `D-081`, `D-084`).
- **Contact Form (`D-075`–`D-081`):** 4 required fields (Full Name, Email Address, Subject, Message 20–2,000 chars with live counter); Unicode-compatible name validation; email format validation; honeypot; target limit of 3 submissions / 10 min (documented as client-side best-effort, not tamper-proof); owner notification only; disabled/loading submit state; success only on confirmed EmailJS response; form reset on success; preserve input on failure with inline retry/error handling.
- **Privacy & Consent (`D-082`–`D-084`):** Full bilingual privacy preference centre (Accept All, Reject Non-Essential, Customise, Consent Withdrawal); no non-essential analytics prior to consent; configurable GA4 Measurement ID; no exposed private credentials.
- **SEO (`D-085`–`D-086`, `D-092`):** Page titles, descriptions, Open Graph metadata, canonical URL, `sitemap.xml`, `robots.txt`, JSON-LD structured data, bilingual metadata, descriptive alt text, indexing configuration.
- **Accessibility & Performance (`D-087`–`D-091`):** WCAG 2.2 AA target, full keyboard accessibility, major modern browsers, equal desktop/tablet/mobile optimization, lazy loading, optimized assets, reduced-motion support, graceful 3D fallbacks.

---

## 7. Backup, Recovery & Security Strategy

### 7.1 Backup & Recovery (`D-094`, `D-096`)
1. **Git History:** All source code, configuration, and governance documents tracked in the private GitHub repository with protected main branch practices.
2. **Release Tags:** Semantic version tags (`vX.Y.Z`) created for every production release to establish known-good checkpoints.
3. **Original Asset Backups:** Raw, unedited owner assets stored separately from optimized web builds (never overwritten by compression/resizing pipelines).
4. **Deployment Rollback:** GitHub Actions workflow supports re-deploying any prior release tag or reverting the offending commit on `main` to restore the previous GitHub Pages artifact.
5. **Recovery Procedures:** Documented repository clone, environment secret restoration (EmailJS/GA4 IDs stored in GitHub Actions secrets/variables), and clean rebuild instructions to be finalized during `PORT-001`.

### 7.2 Security Controls & Honest Limitations (`D-079`, `D-097`–`D-099`)
- **Dependency Auditing:** Automated and periodic `npm audit` checks and lockfile integrity enforcement in CI.
- **Environment Configuration:** Only public, non-secret client configuration (e.g., GA4 Measurement ID, EmailJS public key/service/template IDs) bundled via Vite environment variables; private credentials must never be committed or exposed.
- **Input Validation & Sanitization:** Strict client-side schema validation and safe React rendering (no unsanitized `dangerouslySetInnerHTML`).
- **External-Link Safety:** All external links opening in a new tab must enforce `rel="noopener noreferrer"`.
- **EmailJS Spam Protection:** Client-side honeypot + 3-per-10-min rate-limit throttle (explicitly documented as client-side best-effort, not tamper-proof) paired with EmailJS dashboard domain allowlisting and account quota controls.
- **HTTPS & Security Headers:** Enforced HTTPS via GitHub Pages. Because GitHub Pages does not support custom HTTP response headers directly, compatible `<meta>` Content-Security-Policy and referrer policies will be evaluated and documented without silently changing hosting.

---

## 8. Governance Document Map

| Document | Purpose |
|---|---|
| `PROJECT_MASTER.md` | Authoritative consolidated specification (this document) |
| `PROJECT_STATE.md` | Current phase status, milestones, blockers, and readiness |
| `OWNER_PROFILE.md` | Verified owner identity, positioning, education, skills, services, and privacy boundaries |
| `CONTENT_INVENTORY.md` | Complete inventory of confirmed vs. `PENDING` website content and approval gates |
| `ASSET_INVENTORY.md` | Required media, document, and 3D assets with preservation rules |
| `DECISIONS.md` | Complete 100-decision traceability ledger (`D-001`–`D-100`) and contradiction resolutions |
| `REQUIREMENT_CHECKLIST.md` | Traceable functional, non-functional, security, and governance requirements |
| `TASK_TRACKER.md` | Phase-level work breakdown and `PORT-000` / `PORT-001` task status |
| `PROMPT_LOG.md` | Formal execution log for `PORT-000` and future prompts |
| `KNOWN_ISSUES.md` | Registered technical limitations, risks, blockers, and mitigations |
| `CHANGELOG.md` | Chronological record of specification and project changes |
| `DESIGN_DIRECTION.md` | Brand visual strategy, bilingual & performance direction, and proposed Design Decision Register (`DD-001`–`DD-012`) |
| `DESIGN_REFERENCE_ANALYSIS.md` | Verified comparative research across 10 design categories (A–J) |
| `UI_UX_STRATEGY.md` | 10-section IA & UX strategy, 21-component interaction matrix, responsive & WCAG 2.2 AA strategy |
| `VISUAL_HIERARCHY.md` | Hero experience specification, 3D ribbon fallbacks, and EN/TA typographic scale |
| `ARCHITECTURE.md` | Software architecture, folder boundaries, routing/Pages assessment, integration boundaries & `AD-001`–`AD-009` |
| `TECH_STACK.md` | Verified exact toolchain versions, compatibility, maintenance status, and update policy |
| `DEPENDENCY_REGISTER.md` | Installed `PORT-002`/`PORT-003` dependencies (`0` vulnerabilities) and deferred `PORT-004+` dependencies |
| `DESIGN_SYSTEM.md` | Semantic token architecture, iconography (`lucide-react` + `PkMonogram`), responsive & touch foundations |
| `COMPONENT_LIBRARY.md` | Inventory of 17 reusable foundational primitives & 3 state providers (`Theme`, `Locale`, `Motion`) |
| `TYPOGRAPHY_GUIDE.md` | EN/TA OFL-1.1 font stack, fluid type scale, and Tamil diacritic/casing safeguards |
| `THEME_SPECIFICATION.md` | Zero-flash dual-theme architecture and programmatically verified WCAG 2.2 AA contrast matrix |
| `CORE_PORTFOLIO_SPECIFICATION.md` | Implemented `PORT-004` core sections (Header/Nav, Hero, About, Skills, Experience, Education) and pending content register |
| `PORT-005_IMPLEMENTATION_SPECIFICATION.md` | Implemented `PORT-005` showcase sections, typed content models, URL safety, and confidentiality controls |
| `PORT-005_CONTENT_INVENTORY.md` | `PORT-005` showcase registry status (`0` fabricated records) and required owner inputs |
| `PORT-006_IMPLEMENTATION_SPECIFICATION.md` | Contact UI, validation, EmailJS boundary, rate-limiting/honeypot, Privacy Centre & granular verification status |
| `PORT-006_INTEGRATION_GUIDE.md` | Owner setup guide for EmailJS (`PEND-013`) and consent-gated GA4 (`PEND-012`) |
| `PORT-007_IMPLEMENTATION_SPECIFICATION.md` | Isolated procedural Three.js 3D ribbon architecture, theme adaptation, motion/fallback & lifecycle |
| `PORT-007_PERFORMANCE_AND_MOTION_REPORT.md` | Measured `PORT-006` vs. `PORT-007` bundle comparison & manual browser WebGL QA plan |
| `PORT-008_RESPONSIVE_AUDIT_REPORT.md` | Section-by-section responsive audit, 7 defects fixed (`320px` header, sticky offset, Tamil wrap, `BackToTop`) |
| `PORT-008_CROSS_DEVICE_QA_REPORT.md` | Host browser inventory, automated vs. manual browser QA separation & pre-production checklist |
| `PORT-008_ACCESSIBILITY_AUDIT_REPORT.md` | WCAG 2.2 AA automated/code audit & remaining live axe/screen-reader pre-production gate |
| `PORT-009_FUNCTIONALITY_TEST_REPORT.md` | Feature-by-feature functionality test matrix across Areas A–I (`49/49` tests) |
| `PORT-009_INTEGRATION_TEST_REPORT.md` | Unit vs. DOM vs. mocked integration vs. live QA separation & security/config audit |
| `PORT-009_REGRESSION_TEST_REPORT.md` | Exact command exit codes, build metrics & per-file regression breakdown (`11` files, `49` tests) |
| `PORT-009_DEFECT_REGISTER.md` | `0` newly discovered defects + retained pre-production blockers |
