# PUBLIC REPOSITORY SECURITY & RELEASE READINESS AUDIT

**Document ID:** `DOC-PEND001-PUBAUDIT-001`  
**Task:** `PEND-001` — Public Repository Security & Release Readiness Audit  
**Target Repository:** `Karthik-006-lgtm/priya-portfolio` (Current Visibility: `PRIVATE`)  
**Local Project:** `priya portfolio` (read-only inspection)  
**Audit Date:** 2026-12-21  
**Final Public-Release Readiness Classification:** **`BLOCKED` / `OWNER REVIEW REQUIRED`**

---

## 1. Executive Summary

A read-only security, privacy, asset, documentation, Git-history, and deployment audit was performed across all `148` project files (excluding `node_modules/`, `.git/`, and `dist/`) plus the local `dist/` production bundle to determine whether `Karthik-006-lgtm/priya-portfolio` can safely become **PUBLIC** on GitHub Free.

- **Secrets, Credentials & Sensitive PII:** **`PASS`** — `0` real API keys, tokens, private keys, database URIs, EmailJS credentials, GA4 IDs, `.env` secret files, phone numbers, or residential addresses were found in source code, configuration, documentation, or `dist/`.
- **Why Public Visibility Is Currently `BLOCKED` / `OWNER REVIEW REQUIRED`:**
  1. **Governance & Ownership Conflict (`PUB-001`, High — `BLOCKED` / `OWNER REVIEW REQUIRED`):** Approved decisions `D-072` (Private GitHub repository) and `D-073` (Priyadarshini K. owns the infrastructure/repository; developer has collaborator access only) conflict with making `Karthik-006-lgtm/priya-portfolio` public without an explicit, documented owner Change Request (`D-074`).
  2. **47 Internal Governance, Audit & Prompt-Log Documents in Root (`PUB-002`, High — `OWNER REVIEW REQUIRED`):** Root contains 47 `.md` files (`PROMPT_LOG.md`, `KNOWN_ISSUES.md`, `PROJECT_STATE.md`, `PORT-005`–`PORT-011` reports, etc.) exposing internal security/rate-limit limitations (`ISS-002`, `ISS-003`), pending owner blockers, and AI execution logs. These should not be exposed publicly without owner review or removal/relocation to a private archive.
  3. **Local Developer Machine Paths in Two `PORT-011` Reports (`PUB-003`, Medium — `FAIL`):** `6` occurrences of local Windows username/workspace paths exist in `PORT-011_BACKUP_AND_ROLLBACK_PLAN.md` (`1`) and `PORT-011_DEPLOYMENT_READINESS_REPORT.md` (`5`).
  4. **Remote Repository & Git History `NOT VERIFIED` (`PUB-004`, High — `NOT VERIFIED`):** Local Git has `0` commits and `0` remotes; `gh` CLI is unauthenticated. Historical commits or remote settings on `Karthik-006-lgtm/priya-portfolio` could not be inspected.
  5. **GitHub Actions Mutable Tag Pinning (`PUB-005`, Medium — `OWNER REVIEW REQUIRED`):** Workflows pin official Actions by major tags (`@v3`, `@v4`, `@v5`) rather than immutable commit SHAs.

**Verdict:** Do **NOT** change repository visibility to `PUBLIC` until all High/Medium findings above are resolved and Priyadarshini K. provides explicit written approval.

---

## 2. Scope & Inspection Methodology

- **Mode:** Strictly read-only local inspection. Zero existing project files edited, redacted, moved, or deleted; zero Git state commands (`add`, `commit`, `push`, `tag`); zero GitHub API/UI mutations; zero external scanning uploads.
- **Automated Read-Only Scans Executed:**
  - Full recursive inventory of all `148` non-ignored workspace files (`src/`, `public/`, `.github/`, root configs, and `47` Markdown files).
  - Case-sensitive regex scans for GitHub tokens, Google API keys, AWS keys, PEM private keys, DB connection strings, real EmailJS/GA4 IDs, Indian/international phone numbers, pincodes, email addresses, and local developer machine paths.
  - Separate read-only scan of `dist/index.html`, `dist/assets/*.js`, and `dist/assets/*.css`.
  - Read-only Git metadata inspection (`git branch`, `git rev-list`, `git tag`, `git remote`, `.git/objects/`).

---

## 3. File Inventory Inspected

| Category | Count | Key Files Inspected |
|---|---|---|
| Application Source & Tests (`src/`) | 86 | `src/App.tsx`, `src/sections/*`, `src/components/*`, `src/features/*`, `src/locales/*`, `src/constants/site.ts`, `src/test/*` |
| Public Static Assets (`public/`) | 5 | `public/.gitkeep`, `public/404.html`, `public/favicon.svg`, `public/og-preview.svg`, `public/robots.txt` |
| Environment Templates | 1 | `.env.example` (no `.env`, `.env.local`, or `.env.production` files exist) |
| GitHub Actions Workflows (`.github/workflows/`) | 2 | `.github/workflows/ci.yml`, `.github/workflows/deploy.yml` |
| Build, Lint & Dependency Configs | 7 | `package.json`, `package-lock.json`, `vite.config.ts`, `vitest.config.ts`, `tsconfig*.json`, `eslint.config.js`, `.gitignore`, `.prettierrc`, `index.html` |
| Governance & Phase Markdown Docs | 47 | `PROJECT_MASTER.md`, `PROJECT_STATE.md`, `OWNER_PROFILE.md`, `CONTENT_INVENTORY.md`, `ASSET_INVENTORY.md`, `DECISIONS.md`, `PROMPT_LOG.md`, `KNOWN_ISSUES.md`, `PORT-005`–`PORT-011` reports, etc. |
| **Total Workspace Files Inspected** | **148** | *(Excludes `node_modules/`, `.git/`, and `dist/`; `dist/` scanned separately)* |

---

## 4. Secret & Credential Scan Findings (`Part B`)

| File Path | Finding Category | Severity | Confirmed Sensitive or Manual Review? |
|---|---|---|---|
| All workspace files (`148`) | GitHub tokens (`ghp_`/`github_pat_`), Google API (`AIza`), AWS (`AKIA`), Private Keys, DB URIs, Real EmailJS IDs, Hardcoded Passwords | **None (`0` hits)** | `PASS` — No credentials detected |
| `PORT-006_INTEGRATION_GUIDE.md` (1 hit) | Synthetic GA4 ID format example | **Info** | Confirmed non-sensitive documentation placeholder (not a real property ID) |
| `src/test/integration.test.tsx` (2 hits), `src/test/privacy.test.tsx` (1 hit) | Synthetic GA4 ID test fixture | **Info** | Confirmed non-sensitive unit-test mock (not a real property ID) |
| `.env.example` | Empty public `VITE_*` variable names only | **Info** | Confirmed public-safe client template (no values populated) |
| `dist/index.html`, `dist/assets/*.js`, `dist/assets/*.css` | Secret/token/path scan | **None (`0` hits)** | `PASS` — No credentials or local paths in build output |

> **Client-Side Public Identifiers vs. Secrets:** All `VITE_*` variables (`VITE_BASE_PATH`, `VITE_SITE_URL`, `VITE_GA4_MEASUREMENT_ID`, `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`) are public client-side identifiers by design and are currently unset. No private keys or server secrets exist anywhere in the repository.

---

## 5. Personal Information Findings (`Part A`)

| Finding Category | Files Affected | Count | Assessment |
|---|---|---|---|
| **Personal Phone Numbers (`D-007`)** | None in `src/`, docs, or `dist/index.html` / `dist/assets/index-*.js` *(3 regex false positives in minified Three.js numeric constants inside `dist/assets/RibbonScene-*.js`)* | **`0` real hits** | **`PASS`** — Strictly excluded |
| **Residential Address / Pincode** | None (`605xxx` / street address scan: `0` hits) | **`0` hits** | **`PASS`** — Only city/country (`Puducherry, India`) present |
| **Public Contact Email (`D-006`)** | 16 files (`src/constants/site.ts`, `src/locales/en.ts`, `src/locales/ta.ts`, governance docs) | `1` real address (owner-approved public email) + `4` RFC-2606 `@example.com` test fixtures | **`PASS`** — Confirmed public contact email per `D-006` |
| **Local Developer OS Username / Paths** | `PORT-011_BACKUP_AND_ROLLBACK_PLAN.md` (1), `PORT-011_DEPLOYMENT_READINESS_REPORT.md` (5) | **`6` hits** | **`FAIL` (Medium)** — Exposes local Windows developer path/username in Markdown |
| **Unpublished Personal Content (`D-064`)** | None (`src/data/showcase.ts` empty; no unpublished projects, clients, resume, or photos) | **`0` hits** | **`PASS`** — Zero unapproved content embedded |

---

## 6. Git History Findings (`Part C`)

- **Local Git State:** Branch `main`, **`0` commits**, **`0` tags**, **`0` loose objects** in `.git/objects/`, **`0` configured remotes**.
- **Historical Commit Scan Status:** **`NOT VERIFIED`** — Historical commit scanning is unavailable locally because no local Git commit history exists yet.
- **Remote Repository (`Karthik-006-lgtm/priya-portfolio`) History:** **`NOT VERIFIED`** — `gh` CLI is not authenticated and no remote is connected locally. Before changing visibility on GitHub, the repository owner must inspect the existing remote commit history on `Karthik-006-lgtm/priya-portfolio` (if any commits already exist remotely) to ensure no prior commits contained `.env` files, personal data, or credentials.

---

## 7. Copyright & Asset Findings (`Part D`)

| Asset / Dependency | Location | License / Ownership Status | Public Release Assessment |
|---|---|---|---|
| `public/favicon.svg`, `public/og-preview.svg` | `public/` | Original bespoke PK monogram vector assets created for Priyadarshini K. | `OWNER REVIEW REQUIRED` (owner brand sign-off) |
| `public/404.html`, `public/robots.txt`, `public/.gitkeep` | `public/` | Project static files (no third-party media) | `PUBLIC_SAFE` |
| `assets-originals/` | Does not exist | `0` original owner photos, `0` Resume PDFs, `0` client screenshots, `0` third-party logos | `PASS` (no unapproved personal/client assets present) |
| Web Fonts (`Instrument Serif`, `Plus Jakarta Sans`, `Noto Serif Tamil`, `Noto Sans Tamil`) | Loaded via Google Fonts CDN (`index.html`) | SIL Open Font License 1.1 (no font binaries committed) | `PUBLIC_SAFE` |
| npm Packages (`react`, `three`, `tailwindcss`, `lucide-react`, `@emailjs/browser`) | `package.json` / `package-lock.json` | Permissive open-source licenses (MIT / ISC / BSD) | `PUBLIC_SAFE` |

---

## 8. Documentation Privacy Classification (`Part E`)

| Document(s) | Classification | Rationale |
|---|---|---|
| `ARCHITECTURE.md`, `COMPONENT_LIBRARY.md`, `DESIGN_DIRECTION.md`, `DESIGN_REFERENCE_ANALYSIS.md`, `DESIGN_SYSTEM.md`, `TECH_STACK.md`, `THEME_SPECIFICATION.md`, `TYPOGRAPHY_GUIDE.md`, `UI_UX_STRATEGY.md`, `VISUAL_HIERARCHY.md`, `CORE_PORTFOLIO_SPECIFICATION.md`, `DEPENDENCY_REGISTER.md`, `CHANGELOG.md` | **`OWNER_REVIEW_REQUIRED`** | Technical/design specifications with no secrets, but expose full internal engineering blueprint and phase history; owner should confirm whether to publish or keep private. |
| `OWNER_PROFILE.md`, `PROJECT_MASTER.md`, `DECISIONS.md`, `REQUIREMENT_CHECKLIST.md` | **`OWNER_REVIEW_REQUIRED`** | Contain confirmed public profile details alongside internal governance rules, ownership terms (`D-073`), and pending-item registers. |
| `PORT-011_BACKUP_AND_ROLLBACK_PLAN.md`, `PORT-011_DEPLOYMENT_READINESS_REPORT.md` | **`PUBLIC_AFTER_REDACTION`** *(or `INTERNAL_ONLY`)* | Contain `6` local Windows developer path/username strings (`PUB-003`) plus internal deployment/rollback runbooks. |
| `PROMPT_LOG.md`, `KNOWN_ISSUES.md`, `PROJECT_STATE.md`, `TASK_TRACKER.md`, `CONTENT_INVENTORY.md`, `ASSET_INVENTORY.md`, `PORT-005_CONTENT_INVENTORY.md`, `PORT-005_IMPLEMENTATION_SPECIFICATION.md`, `PORT-006_IMPLEMENTATION_SPECIFICATION.md`, `PORT-006_INTEGRATION_GUIDE.md`, `PORT-007_IMPLEMENTATION_SPECIFICATION.md`, `PORT-007_PERFORMANCE_AND_MOTION_REPORT.md`, `PORT-008_ACCESSIBILITY_AUDIT_REPORT.md`, `PORT-008_CROSS_DEVICE_QA_REPORT.md`, `PORT-008_RESPONSIVE_AUDIT_REPORT.md`, `PORT-009_DEFECT_REGISTER.md`, `PORT-009_FUNCTIONALITY_TEST_REPORT.md`, `PORT-009_INTEGRATION_TEST_REPORT.md`, `PORT-009_REGRESSION_TEST_REPORT.md`, `PORT-010_ACCESSIBILITY_AUDIT_REPORT.md`, `PORT-010_PERFORMANCE_AUDIT_REPORT.md`, `PORT-010_PRODUCTION_QUALITY_REPORT.md`, `PORT-010_REMEDIATION_REGISTER.md`, `PORT-010_SEO_AUDIT_REPORT.md`, `PORT-011_FINAL_LAUNCH_CHECKLIST.md`, `PORT-011_OWNER_ACTION_REGISTER.md`, `PORT-011_PRODUCTION_READINESS_REPORT.md`, `PORT-011_SECURITY_AND_PRIVACY_REPORT.md`, `PUBLIC_REPOSITORY_SECURITY_AUDIT.md` | **`INTERNAL_ONLY`** | Internal AI prompt logs, vulnerability/limitation analyses (`ISS-001`–`ISS-012`), client-side rate-limit bypass notes, QA blocker registers, and pending personal asset tracking. Should **not** be exposed in a public repository. |

---

## 9. Workflow & Deployment Security Findings (`Part F`)

| Check | Status | Evidence |
|---|---|---|
| Environment-file exclusion (`.gitignore`) | **`PASS`** | `.env`, `.env.*`, `!.env.example` verified active. |
| Deployment safety condition (`deploy.yml`) | **`PASS`** | `deploy` job requires `needs: build` and `if: ${{ vars.ALLOW_PRODUCTION_DEPLOYMENT == 'true' }}`. |
| GitHub Actions permissions | **`PASS`** | `ci.yml`: `contents: read`; `deploy.yml`: `contents: read`, `pages: write`, `id-token: write`. |
| External Action dependencies | **`PASS`** | Uses official `actions/*` only (`checkout`, `setup-node`, `configure-pages`, `upload-pages-artifact`, `deploy-pages`). |
| SHA pinning status | **`FAIL` (Medium)** | Actions are pinned to mutable major tags (`@v3`, `@v4`, `@v5`) rather than full 40-char commit SHAs (`PUB-005`). |
| Public client config & build-time exposure | **`PASS`** | `vite.config.ts` sets `sourcemap: false`; `VITE_*` vars are public-only and currently unset; `dist/` has `0` secrets and `0` local paths. |

---

## 10. Risk Register

| Risk ID | Severity | Area | Description | Status |
|---|---|---|---|---|
| `PUB-001` | **High** | Governance / Ownership | Making `Karthik-006-lgtm/priya-portfolio` public contradicts `D-072` (Private repo) and raises an account-ownership mismatch against `D-073` (Priyadarshini K. owns infrastructure/repo). | `BLOCKED` |
| `PUB-002` | **High** | Documentation Privacy | `47` internal governance, prompt-log, and audit `.md` files reside in the repo root and would become world-readable if pushed to a public repo. | `OWNER REVIEW REQUIRED` |
| `PUB-003` | **Medium** | Developer Privacy | `6` local Windows machine username/directory paths appear in `PORT-011_BACKUP_AND_ROLLBACK_PLAN.md` and `PORT-011_DEPLOYMENT_READINESS_REPORT.md`. | `FAIL` |
| `PUB-004` | **High** | Git History | Local repo has `0` commits; existing remote `Karthik-006-lgtm/priya-portfolio` commit history and settings could not be audited (`gh` unauthenticated, no remote linked). | `NOT VERIFIED` |
| `PUB-005` | **Medium** | Supply Chain / CI | GitHub Actions in `ci.yml` and `deploy.yml` use mutable major version tags instead of full commit SHA pins. | `OWNER REVIEW REQUIRED` |

---

## 11. Required Remediation Actions (Before Any Public Visibility Change)

1. **Formal Governance Change Request (`PUB-001`):** Obtain explicit written owner approval from Priyadarshini K. modifying `D-072` (private → public on GitHub Free) and explicitly confirming repository ownership/transfer policy (`D-073`) for `Karthik-006-lgtm/priya-portfolio`.
2. **Exclude or Relocate Internal Documentation (`PUB-002`, `PUB-003`):** Remove or archive all `INTERNAL_ONLY` governance/audit/prompt-log `.md` files out of the public repository (keeping them in a private archive), and redact any local machine paths in any document intended to remain public.
3. **Audit Existing Remote History (`PUB-004`):** Inspect `Karthik-006-lgtm/priya-portfolio` directly on GitHub to confirm it has `0` sensitive historical commits, branches, tags, or leaked files prior to changing visibility.
4. **Pin GitHub Actions to Full Commit SHAs (`PUB-005`, Recommended):** Pin `actions/checkout`, `actions/setup-node`, `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages` to verified 40-character commit SHAs before public exposure.
5. **Confirm Remote Protections:** Verify `ALLOW_PRODUCTION_DEPLOYMENT` is unset, `github-pages` environment has required reviewers enabled, and default branch protection is configured before any push.

---

## 12. Owner Approval Requirements

Before changing visibility from `PRIVATE` to `PUBLIC`, Priyadarshini K. must explicitly approve:
1. Change Request updating `D-072` (Private → Public repository to use GitHub Free Pages).
2. Repository ownership/hosting account arrangement (`Karthik-006-lgtm/priya-portfolio` vs. Priyadarshini K.'s own GitHub account per `D-073`).
3. Which documentation files (if any) may be included in a public repository versus retained privately.
4. Separate explicit authorization before any future public GitHub Pages deployment.

---

## 13. Final Public-Release Readiness Classification

| Dimension | Classification |
|---|---|
| Source Code & `dist/` Secret / PII Hygiene | **`PASS`** |
| `.gitignore` & Deployment Safety Gate | **`PASS`** |
| Local Machine Path Hygiene (`PORT-011` Docs) | **`FAIL`** |
| Internal Governance Docs Exposure | **`OWNER REVIEW REQUIRED`** |
| GitHub Actions SHA Pinning | **`OWNER REVIEW REQUIRED`** |
| Remote Repo & Historical Commit Audit | **`NOT VERIFIED`** |
| Governance Compliance (`D-072` / `D-073`) | **`BLOCKED`** |
| **OVERALL PUBLIC REPOSITORY READINESS** | **`BLOCKED` / `OWNER REVIEW REQUIRED`** |
