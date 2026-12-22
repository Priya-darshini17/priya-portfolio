# PORT-011 OWNER ACTION REGISTER — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-PORT011-ACT-001`  
**Phase:** `PORT-011` — Final Production Readiness & Launch Governance  
**Prompt ID:** `PORT-011-001`  
**Date:** 2026-12-21  
**Owner:** Priyadarshini K.

---

## 1. Consolidated Pending Owner Actions (`PEND-001`–`PEND-015` + Launch Gates)

| Action ID | Priority | Category | Required Owner Action | Unblocks | Current Status |
|---|---|---|---|---|---|
| `PEND-001` | **P0 (Critical)** | Hosting / Cloudflare Pages Free (`CR-001`, `CR-003`) | Approve Cloudflare Pages Free project name (`https://<approved-project-name>.pages.dev`) for initial **Direct Upload** of `dist/` (`$0`, no Git connection and no GitHub backup dependency). *(Historical GitHub Pages plan blocker `ISS-001` superseded by `CR-001`.)* | Live Cloudflare Pages hosting & confirmed `.pages.dev` URL | `BLOCKED` / `PENDING` |
| `ISS-012` | **P1 (High)** | Version Control / Backup (`D-069`, `D-072`, `D-096`) | Create initial baseline commit on `main` and push to owner's private GitHub repository for off-machine backup. *(Independent of Cloudflare Pages Direct Upload — not required to configure Cloudflare hosting.)* | Private Git version history & off-machine backup | `OPEN` |
| `PEND-011` | **N/A (Removed)** | Paid Domain (`CR-002`, `CR-003`) | **Removed (`NOT_REQUIRED`).** No domain purchase (`priyadarshini.design`), registrar selection, DNS, or renewal budget required. Free SEO canonical/sitemap/OG URLs will use `https://<approved-project-name>.pages.dev` once `PEND-001` is established. | Free `.pages.dev` SEO finalization (via `PEND-001`) | `NOT_REQUIRED` |
| `PEND-013` | **Deferred** | Contact / EmailJS (`CR-008`) | **`CR-008`: Deferred from the initial launch** (not completed or verified). Initial launch uses direct `mailto:priyadarshini172005@gmail.com`; no EmailJS credentials required. Reconsider only via a separate post-launch Change Request. | N/A (not an initial-launch blocker) | `DEFERRED_POST_LAUNCH` |
| `PEND-012` | **Deferred** | Analytics / GA4 | **`CR-007`: Deferred from the initial launch.** Do **not** create or supply a GA4 Measurement ID, and leave `vars.VITE_GA4_MEASUREMENT_ID` / `.env` unset. No GA4 scripts or events at initial launch. Consent/privacy controls are kept. Reconsider only via a separate approved Change Request. | N/A (not an initial-launch blocker) | `DEFERRED_POST_LAUNCH` |
| `PEND-002` | **Post-Launch** | Social Links | Provide and approve verified URLs for LinkedIn, GitHub, Behance, and Figma Community (`CR-007` post-launch content). | Footer & Contact social links | `POST_LAUNCH` |
| `PEND-003` | **P2 (Optional)** | Visual Asset | Supply original high-resolution profile photograph(s) and approve optimized web copy (`D-094`). Eligible for initial launch **only if supplied and approved** (`CR-007`); otherwise the branded PK fallback stays. | About section portrait (replaces branded PK fallback) | `PENDING OWNER ACTION` (Optional) |
| `PEND-004` | **Post-Launch** | Document Asset | Supply final Resume PDF and approve publication (`CR-007` post-launch content). | Hero "Download Resume" CTA | `POST_LAUNCH` |
| `PEND-005` | **Post-Launch** | Portfolio Content | Provide authentic details & case study narratives for 3–5 projects and approve each individually (`D-093`; `CR-007` post-launch). | Projects & Case Studies showcase | `POST_LAUNCH` |
| `PEND-006` | **Post-Launch** | Project Assets | Supply original project screenshots/design exports (preserved untouched; optimized separately; `CR-007` post-launch). | Project card & gallery visuals | `POST_LAUNCH` |
| `PEND-007` | **Post-Launch** | Legal / Rights | Confirm publication permissions / NDA clearance for any client or collaborative work (`CR-007` post-launch). | Legal publication of Projects & Freelance items | `POST_LAUNCH` |
| `PEND-008` | **Post-Launch** | Freelance Content | Provide freelance project summaries, roles, deliverables, and client anonymization rules (`CR-007` post-launch; confirmed services remain initial-launch eligible). | Freelance Work showcase | `POST_LAUNCH` |
| `PEND-009` | **Post-Launch** | Credentials | Provide exact certification names, issuers, dates, and credential-ID publication permissions (`CR-007` post-launch). | Certifications showcase | `POST_LAUNCH` |
| `PEND-010` | **Post-Launch** | Credentials | Provide exact achievements/hackathons/competitions, dates, awards/participation status, and evidence (`CR-007` post-launch). | Achievements showcase | `POST_LAUNCH` |
| `PEND-014` | **Post-Launch** | Career History | Provide verified experience entries (roles, organizations, dates, responsibilities), if any (`CR-007` post-launch). | Experience timeline | `POST_LAUNCH` |
| `PEND-015` | **Closed (Approved)** | Bilingual QA (`2026-12-22`) | Explicitly approved by Priyadarshini K. on `2026-12-22` (`PORT-011_BILINGUAL_FINAL_REVIEW.md` preserved as the approved initial-launch English & Tamil content baseline). | Initial-launch bilingual sign-off cleared | **`OWNER_APPROVED / CLOSED`** |
| `ACT-QA-01` | **Closed (Scope Revised)** | QA Scope (`CR-004`–`CR-006`) | **In-scope QA complete:** Desktop Chrome & Edge (`18/18` viewports EN/TA + software WebGL/SVG + basic keyboard/focus) and automated accessibility/contrast/build checks are **`VERIFIED`**. Firefox, Safari, physical Android/iOS, USB/ADB, real hardware GPU/WebGL, and manual NVDA/200–400% zoom/High Contrast/enterprise WCAG certification are **`OUT OF SCOPE`** (not `PASS`/`VERIFIED`; no WCAG 2.2 AA certification claimed). | In-scope QA gate cleared | `VERIFIED` *(Removed Items `OUT OF SCOPE`)* |
| `ACT-LAUNCH-01` | **P0 (Critical)** | Governance | Explicitly approve `PORT-011` audit reports, and subsequently issue separate explicit authorization to tag `v1.0.0` and deploy publicly. | Public launch | `PENDING OWNER ACTION` |
