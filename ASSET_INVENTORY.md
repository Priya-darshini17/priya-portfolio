# ASSET INVENTORY — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-ASSET-001`  
**Phase:** `PORT-000`  
**Last Updated:** 2026-12-21  
**Traceability:** `D-008`, `D-024`, `D-041`–`D-043`, `D-052`, `D-062`–`D-063`, `D-091`, `D-093`–`D-094`, `D-096`  

---

## 1. Asset Governance & Preservation Rules

1. **Preserve Originals (`D-094`):** Every original file provided by the owner (photos, screenshots, design exports, resume PDFs, certificates) MUST be stored untouched in a dedicated originals/backup archive outside the web optimization output path.
2. **Separate Optimized Copies (`D-094`, `D-091`):** Create web-optimized derivatives (e.g., WebP/AVIF, responsive sizes, compressed 3D assets) separately for the application bundle.
3. **Owner Approval Gate (`D-093`):** No personal asset may be published until individually approved by Priyadarshini K.
4. **No Placeholder Leaks (`D-064`):** Do not commit stock photos or fictional screenshots that could be mistaken for owner assets or accidentally deployed.
5. **Accessibility (`D-086`, `D-087`):** Every meaningful visual asset must have accurate English and Tamil `alt` text; decorative assets must be marked appropriately (`alt=""` / `aria-hidden="true"`).

---

## 2. Required Asset Register

| Asset ID | Category | Asset Name / Purpose | Source | Original Archived? | Optimized Copy? | Status | Pending Ref |
|---|---|---|---|---|---|---|---|
| `AST-001` | Brand | PK Monogram Vector Logo (Light & Dark variants) | To be designed in `PORT-001+` | N/A (Design) | No | `PENDING_DESIGN` | — |
| `AST-002` | Brand | PK Monogram Favicon Set (SVG, ICO, Apple Touch, Manifest icons) | Derived from `AST-001` | N/A (Design) | No | `PENDING_DESIGN` | — |
| `AST-003` | Brand / SEO | Personal-Brand Social Sharing Preview (Open Graph 1200×630) | To be designed & owner-approved | N/A (Design) | No | `PENDING_DESIGN` | — |
| `AST-004` | Hero 3D | Flowing 3D Ribbon Asset / Procedural WebGL Scene + Static/Reduced-Motion Fallback | To be engineered in `PORT-001+` | N/A (Code/3D) | No | `PENDING_DESIGN` | — |
| `AST-005` | Personal | Owner Profile Photograph(s) | Owner-supplied | No | No | `PENDING` | `PEND-003` |
| `AST-006` | Personal | Owner Resume PDF (for "Download Resume" CTA) | Owner-supplied | No | No | `PENDING` | `PEND-004` |
| `AST-007` | Projects | Project Screenshots & Mockups (3–5 projects) | Owner-supplied | No | No | `PENDING` | `PEND-006` |
| `AST-008` | Projects | Project Design Source Files / Case Study Visuals | Owner-supplied | No | No | `PENDING` | `PEND-006` |
| `AST-009` | Freelance | Freelance Project Visuals (subject to client permissions) | Owner-supplied | No | No | `PENDING` | `PEND-007`, `PEND-008` |
| `AST-010` | Credentials | Certification & Achievement Evidence / Badges | Owner-supplied | No | No | `PENDING` | `PEND-009`, `PEND-010` |

---

## 3. Planned Directory Separation (For `PORT-001` Implementation)

- **Original Owner Assets (Untouched Backup):** Stored in owner-controlled backup storage (and/or a clearly segregated non-public originals archive, excluded from public `dist/` build artifacts unless explicitly approved for download like Resume PDF).
- **Web-Optimized Public Assets:** Stored in `public/` or `src/assets/` during `PORT-001+`, generated strictly as separate copies from originals.
