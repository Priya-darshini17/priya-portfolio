# PORT-011 BACKUP, RECOVERY & ROLLBACK PLAN — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-PORT011-BCP-001`  
**Phase:** `PORT-011` — Final Production Readiness & Launch Governance  
**Prompt ID:** `PORT-011-001`  
**Date:** 2026-12-21  
**Traceability:** `D-069`, `D-071`, `D-073`, `D-094`, `D-096`

---

## 1. Current Repository & Backup Baseline

- **Current Git State (`2026-12-21`):** Local Git repository initialized on branch `main`, currently with **`0` commits** and **`0` remotes** (all workspace source and governance files are intact and untracked in `c:\Users\karthik\Downloads\priya portfolio`).
- **Pre-Launch Mandatory Step:** Before any deployment or further edits, create an annotated initial baseline commit on `main` and push to the owner's private GitHub repository (`PEND-001`), ensuring complete version history and off-machine redundancy.

---

## 2. Release Tagging & Stable Commit Strategy

1. **Branch Discipline:** `main` holds verified, owner-approved release code only; feature/content updates use short-lived branches merged via Pull Request after `.github/workflows/ci.yml` passes.
2. **Semantic Version Tags:** Every production deployment MUST originate from an annotated Git tag on `main`:
   - `v1.0.0` — Initial owner-approved public launch
   - `v1.0.x` — Content/asset updates or bugfixes
   - `v1.x.0` — Owner-approved feature additions (e.g., `/ta/` pre-render)
3. **Immutable Audit Trail:** Never force-push (`git push --force`) to `main` or delete published release tags.

---

## 3. Production Deployment Rollback Procedures

### Option A — Fast Tag Re-Deploy (Recommended, < 3 minutes)
1. Identify the last known-good release tag (e.g., `v1.0.0`) via `git tag -l`.
2. In GitHub Actions, open **Deploy to GitHub Pages (Gated)** (`.github/workflows/deploy.yml`).
3. Click **Run workflow**, select the known-good tag (e.g., `v1.0.0`), and execute.
4. GitHub Actions rebuilds the verified static artifact from the locked `package-lock.json` and republishes it to GitHub Pages.

### Option B — Git Revert Commit on `main` (Permanent Rollback)
1. Run `git revert <bad-commit-sha>` on `main` (preserving full history).
2. Run `npm run verify` locally and confirm CI passes.
3. Create a new patch tag (e.g., `v1.0.1`) and deploy via `deploy.yml`.

### Option C — Emergency Incident Takedown
- If a critical privacy/security leak occurs, the repository owner (Priyadarshini K.) can immediately unpublish GitHub Pages in **Repository Settings → Pages** while remediating on a hotfix branch.

---

## 4. Original Asset & Governance Backup Strategy (`D-094`, `D-096`)

1. **Untouched Original Owner Assets:**
   - Every original file provided by Priyadarshini K. (profile photographs, Resume PDF source, high-resolution project screenshots, Figma exports, certificates) MUST be stored in an owner-controlled external backup (e.g., encrypted cloud drive + offline copy) **outside** `public/`.
   - Web-optimized derivatives (`.webp`, `.avif`, resized `.png`) are generated separately into `public/` or `src/assets/`. Original files are **never** overwritten or destructively compressed.
2. **Governance Documentation Backup:**
   - All 47 governance, design, architecture, QA, and audit `.md` documents remain version-controlled in the private GitHub repository and should be mirrored in the owner's periodic archive snapshot at each release tag.
3. **Configuration Backup:**
   - Keep a secure, owner-only record of GitHub Actions `vars.*` names, DNS records (`PEND-011`), EmailJS template HTML (`PEND-013`), and GA4 property ID (`PEND-012`) in the owner's password manager/vault — never in Git.
