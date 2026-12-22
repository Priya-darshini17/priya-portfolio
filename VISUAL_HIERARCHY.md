# VISUAL HIERARCHY & HERO SPECIFICATION — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-VHIER-001`  
**Phase:** `PORT-001` (Design Research & Creative Direction)  
**Status:** `PROPOSED — PENDING VERIFICATION & OWNER APPROVAL`  
**Last Updated:** 2026-12-21  
**Traceability:** `D-008`–`D-010`, `D-016`, `D-023`–`D-027`, `D-050`–`D-052`, `D-087`, `D-091`  

---

## 1. Hero Experience Strategy (`D-023`–`D-027`)

### 1.1 Hero Concept & Composition
- **Approved Concept:** Futuristic immersive hero featuring a **flowing 3D ribbon**, composed as a balanced split layout: **Left-side editorial introduction & CTAs** paired with **Right-side flowing 3D ribbon**.
- **Spatial Balance (Desktop / Laptop `≥ 900px`):**
  - Left Column (`7 / 12` columns): Brand eyebrow/availability indicator, Display Headline (`H1`), Professional Positioning, Tagline, Primary CTA pair, and Secondary CTA utility row.
  - Right Column (`5 / 12` columns): Flowing 3D emerald-lit obsidian/alabaster ribbon floating in generous negative space with subtle depth-of-field and rim lighting.

```text
+-------------------------------------------------------------------------+
| [PK]        About  Skills  Services  Projects  Contact    [EN|தமிழ்] (◐) |
+-------------------------------------------------------------------------+
|                                      |                                  |
|  ● Open to freelance & full-time     |                                  |
|                                      |         ~~~  /\  ~~~             |
|  Priyadarshini K.                    |       /   ~~/  \~~   \           |
|  Creative UI/UX Designer &           |      |  FLOWING 3D    |          |
|  Frontend Developer                  |       \   RIBBON     /           |
|                                      |         ~~~  \/  ~~~             |
|  Designing meaningful digital        |      (Emerald rim-lit,           |
|  experiences.                        |       subtle idle flow)          |
|                                      |                                  |
|  [ View My Work ] [ Let's Collaborate ]                                 |
|  ↓ Download Resume  ·  Explore My Skills  ·  Contact Me                 |
+-------------------------------------------------------------------------+
```

### 1.2 Hero Visual Hierarchy (Reading Order)
1. **Level 1 (Status Cue):** Subtle emerald availability dot + concise status label (`Open to freelance & full-time, including remote`).
2. **Level 2 (Primary Focal — `H1`):** `Priyadarshini K.` in high-contrast editorial serif display type, paired seamlessly with `Creative UI/UX Designer & Frontend Developer`.
3. **Level 3 (Tagline):** *Designing meaningful digital experiences.* in calm, readable sans-serif (`18–20px`).
4. **Level 4 (Primary CTAs — Tier 1):** Two high-contrast primary buttons side-by-side (`D-026`):
   - **Primary Solid Emerald:** `View My Work` (scrolls to `#projects`).
   - **Primary Hairline Outlined:** `Let's Collaborate` (scrolls to `#contact`).
5. **Level 5 (Secondary CTAs — Tier 2):** Clean horizontal utility row beneath Primary CTAs (`D-027`, `DD-009`) with crisp icons and hairline hover underlines so all 5 CTAs remain immediately accessible without button clutter:
   - `Download Resume` (downloads approved Resume PDF `PEND-004`, or gracefully routes to request-resume state if pending).
   - `Explore My Skills` (scrolls to `#skills`).
   - `Contact Me` (scrolls to `#contact`).

### 1.3 Flowing 3D Ribbon Composition & Motion Concept (`D-024`, `D-050`–`D-052`, `DD-008`)
- **Form:** A continuous, sculptural Möbius-like or sinusoidal silk/metallic ribbon with smooth geometric curvature—communicating both organic design flow (UI/UX) and mathematical precision (Frontend/AI & DS).
- **Material & Theme Adaptation:**
  - *Dark Theme:* Deep obsidian-graphite sheen with subtle emerald (`#10B981` / `#34D399`) Fresnel rim reflections.
  - *Light Theme:* Sculptural brushed pearl/alabaster satin with deep botanical emerald (`#047857`) edge highlights.
- **Motion Concept:** Slow, meditative idle undulation (`~8–12s` cycle) with gentle, damped pointer-follow tilt on desktop (`lerp` smoothed) — never frantic or dizzying.
- **Loading Behaviour:** Hero text, CTAs, and navigation render immediately at `t = 0`. A lightweight static SVG silhouette/poster occupies the right frame with fixed aspect ratio (zero CLS) while the async WebGL ribbon chunk hydrates and cross-fades in smoothly.
- **Reduced-Motion & Static Fallbacks:**
  - If `prefers-reduced-motion: reduce` is active OR the visitor toggles Motion Off: WebGL animation freezes cleanly or swaps to the static high-resolution editorial SVG ribbon.
  - If WebGL is unsupported, GPU context is lost, or `saveData` is enabled: seamlessly renders the static editorial SVG ribbon with emerald rim gradients and zero error UI.

---

## 2. Typographic Scale & Visual Rhythm (English & Tamil)

All sizes use fluid `clamp()` tokens so typography scales gracefully across Mobile (`360px`) through Desktop (`1440px+`) without abrupt jumps:

| Role | Font Family (EN / TA) | Fluid Size (`clamp`) | Weight | Line-Height (EN) | Line-Height (TA `[lang="ta"]`) | Tracking (EN) |
|---|---|---|---|---|---|---|
| **Display Hero (`H1`)** | Editorial Serif / `Noto Serif Tamil` | `clamp(2.5rem, 5vw, 4.5rem)` (`40–72px`) | `500–600` | `1.08` | `1.32` | `-0.02em` |
| **Section Heading (`H2`)** | Editorial Serif / `Noto Serif Tamil` | `clamp(1.875rem, 3.2vw, 3rem)` (`30–48px`) | `500–600` | `1.15` | `1.35` | `-0.015em` |
| **Card / Subsection (`H3`)** | Modern Sans / `Noto Sans Tamil` | `clamp(1.25rem, 1.8vw, 1.5rem)` (`20–24px`) | `600` | `1.30` | `1.45` | `-0.01em` |
| **Lead / Tagline** | Modern Sans / `Noto Sans Tamil` | `clamp(1.0625rem, 1.4vw, 1.25rem)` (`17–20px`) | `400` | `1.55` | `1.75` | `0` |
| **Body Prose** | Modern Sans / `Noto Sans Tamil` | `1rem` (`16px`) | `400` | `1.60` | `1.75` | `0` |
| **UI Label / Button / Nav** | Modern Sans / `Noto Sans Tamil` | `0.875rem – 0.9375rem` (`14–15px`) | `500` | `1.25` | `1.45` | `+0.01em` |
| **Eyebrow / Metadata / Index** | Modern Sans / `Noto Sans Tamil` | `0.75rem – 0.8125rem` (`12–13px`) | `500` | `1.35` | `1.50` | `+0.06em` (EN uppercase only; never `text-transform: uppercase` on Tamil) |

> **Tamil Typographic Safeguard:** Never apply `letter-spacing` expansion or `text-transform: uppercase` to Tamil script; keep `letter-spacing: 0` for `[lang="ta"]` to preserve connected Tamil glyph shaping.

---

## 3. Section Rhythm, Depth & Attention Flow

1. **Chapter Cadence:** Each of the 10 sections opens with a consistent editorial header pattern: subtle two-digit emerald section index (`01`–`10`) + concise eyebrow label + `H2` editorial serif title + optional `1px` hairline rule.
2. **Visual Attention Hierarchy (Per Viewport):**
   - **Focal 1 (Highest):** Editorial `H1`/`H2` display titles, Primary Emerald CTAs, and the Hero 3D Ribbon.
   - **Focal 2 (Interactive):** Expandable project cards, category filter pills, service cards, and Contact form inputs.
   - **Focal 3 (Supporting):** Secondary metadata (dates, tags, character counts, copyright) in calibrated muted slate (`≥ 4.5:1` contrast).
3. **Elevation Ladder:**
   - **Level 0 (Canvas):** Base page background (`#090B0E` dark / `#F8F9F7` light).
   - **Level 1 (Editorial Surface):** Cards, timeline nodes, form container (`#11151B` dark / `#FFFFFF` light + `1px` hairline border).
   - **Level 2 (Sticky Chrome):** Sticky navigation bar & Back-to-top button (translucent surface + hairline bottom border).
   - **Level 3 (Modal / Overlay):** Mobile Navigation Drawer & Privacy Preference Centre modal (elevated surface + subtle backdrop scrim + focus trap).
