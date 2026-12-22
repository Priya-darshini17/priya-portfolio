# DESIGN DIRECTION — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-DESIGN-001`  
**Phase:** `PORT-001` (Design Research & Creative Direction)  
**Status:** `APPROVED (PORT-001 — Owner Approved DD-001–DD-012)`  
**Last Updated:** 2026-12-21  
**Baseline:** `PORT-000` (`APPROVED`)  

> **Governance Note:** All creative directions in this document strictly preserve the 100 approved `PORT-000` decisions (`D-001`–`D-100`). Design decisions `DD-001`–`DD-012` were explicitly **APPROVED** by the project owner upon closing `PORT-001` (2026-12-21) and promoted into `DECISIONS.md`.

---

## 1. Brand Personality & Visual Identity Principles

### 1.1 Brand Positioning Anchor (`D-001`–`D-010`)
- **Owner:** Priyadarshini K.
- **Role:** Creative UI/UX Designer & Frontend Developer
- **Tagline:** *Designing meaningful digital experiences.*
- **Visual Direction:** **Hybrid Futuristic + Editorial** — combining the calm typographic authority, whitespace discipline, and narrative pacing of luxury editorial publications with the crisp geometric precision, subtle luminance, and interactive spatial craft of futuristic digital interfaces.

### 1.2 Brand Personality Pillars
1. **Editorial Clarity:** Content and typography lead every composition; generous negative space signals confidence and craft.
2. **Engineered Precision:** Hairline borders, disciplined grid alignment, and deliberate micro-interactions prove frontend engineering capability without visual clutter.
3. **Quiet Luxury (Restrained Futurism):** Emerald accents and the flowing 3D ribbon serve as focal signature moments—never competing with readability.
4. **Inclusive & Bilingual Craft:** English and Tamil are treated as first-class typographic citizens, not afterthoughts.

### 1.3 Anti-Patterns Strictly Prohibited
- No excessive neon glows, rainbow gradients, or cyberpunk clutter.
- No generic frosted glassmorphism slapped over busy backgrounds (low-contrast blur traps).
- No decorative-only heavy shaders or particle storms that degrade mobile frame rates or accessibility.
- No invented personal details, fictional projects, or placeholder text that could leak into production (`D-064`).

---

## 2. Color Strategy — Emerald Accent, Dark & Light Themes

> *Color tokens below are proposed specifications (`DD-001`, `DD-002`) calibrated to target WCAG 2.2 AA contrast (≥ 4.5:1 normal text, ≥ 3:1 large text/UI components). Actual contrast compliance will be verified programmatically during implementation.*

### 2.1 Emerald Accent Strategy (`D-010`)
- Emerald is reserved for **intentional visual hierarchy**: primary CTAs, active navigation indicators, interactive focus highlights, subtle 3D ribbon specular edge luminance, and key status accents.
- Target budget: **≤ 10% of visible viewport area** to preserve editorial calm.

### 2.2 Dark Theme Direction (`D-011`–`D-015`) — *Obsidian Atelier*
- **Canvas Background:** Deep obsidian charcoal (`#090B0E`) — avoids harsh pure `#000000` halation while providing an atmospheric stage for the 3D ribbon.
- **Elevated Surface (Cards / Panels):** `#11151B` and `#171C24`.
- **Hairline Borders:** `rgba(255, 255, 255, 0.08)` default; `rgba(16, 185, 129, 0.35)` on interactive highlight.
- **Primary Text:** Crisp off-white (`#F3F5F7`) for comfortable long-form reading.
- **Secondary / Metadata Text:** Muted cool slate (`#9CA3AF`).
- **Emerald Accent (Dark):** Primary fill `#10B981` (with dark obsidian `#052E16` or `#06130D` button text for high contrast); interactive text/link emerald `#34D399` against `#090B0E`.

### 2.3 Light Theme Direction (`D-011`–`D-015`) — *Alabaster Editorial*
- **Canvas Background:** Warm editorial alabaster (`#F8F9F7`) — mimics fine uncoated paper stock rather than glaring clinical `#FFFFFF`.
- **Elevated Surface (Cards / Panels):** `#FFFFFF` with subtle `#E5E8E4` hairline borders.
- **Primary Text:** Deep ink charcoal (`#111418`).
- **Secondary / Metadata Text:** Warm slate (`#525A65`).
- **Emerald Accent (Light):** Deep botanical emerald (`#047857`) for links, text accents, and primary CTA fills (with `#FFFFFF` text) so contrast stays strong on light paper surfaces; hover `#065F46`.

### 2.4 Theme Switching & Zero-Flash Strategy (`D-012`–`D-015`)
- Initial visit follows `window.matchMedia('(prefers-color-scheme: dark)')`.
- Manual toggle overrides system preference and persists in `localStorage`.
- An inline blocking `<script>` in `<head>` resolves and applies `data-theme="dark" | "light"` (and `class="dark"`) before first paint to eliminate theme flash (FOUC).

---

## 3. Typography, Spacing, Grid, Borders, Surfaces & Iconography

### 3.1 Proposed Typography System (`D-016`, `DD-003`)
- **English Editorial Display (H1–H2, Editorial Pull-Quotes, Monogram Context):** `Instrument Serif` or `Cormorant Garamond` (proposed primary: `Playfair Display` or `Instrument Serif` — variable/subsetted WOFF2; crisp high-contrast editorial voice).
- **English Modern Sans-Serif (H3–H6, Body, UI, CTAs, Navigation):** `Plus Jakarta Sans` or `Inter` (proposed primary: `Plus Jakarta Sans` for UI/body warmth + `JetBrains Mono` optional strictly for technical tags/indices if approved).
- **Tamil Editorial & UI Pairing (`D-017`–`D-021`, `DD-004`):**
  - Tamil Display / Editorial Headings: `Noto Serif Tamil` (harmonizes editorial serif tone in Tamil).
  - Tamil Body / UI / Controls: `Noto Sans Tamil` (crisp legibility across small UI labels and forms).
- **Font Loading Strategy:** Self-hosted subsetted `.woff2` files (or preconnected optimized subsets) with `font-display: swap` and matched fallback metric overrides (`size-adjust`, `ascent-override`) to prevent Cumulative Layout Shift (CLS).

### 3.2 Spacing Philosophy & Grid System (`DD-005`)
- **Base Unit:** `4px` micro-grid (`8px` primary rhythm).
- **Editorial Breathing Room:** Generous section vertical padding (`96px–144px` desktop, `64px–88px` tablet, `56px–72px` mobile) to separate narrative chapters cleanly.
- **Container & Grid:**
  - Max content width: `1280px` (`80rem`), centered with fluid horizontal padding (`20px` mobile → `32px` tablet → `48px` laptop/desktop).
  - Editorial reading measure for body prose (About, Case Study text): constrained to `60–68ch`.
  - 12-column CSS Grid on desktop/laptop, 8-column on tablet, 4-column on mobile.

### 3.3 Border, Radius, Surface & Depth Language (`DD-006`)
- **Borders:** `1px` crisp hairline dividers and card outlines as the primary structural separator (editorial precision).
- **Radius Language:** Controlled architectural radii — `2px–4px` for editorial tags/badges, `8px` for buttons and form inputs, `12px–16px` for cards/modals, `9999px` (pill) reserved selectively for theme/language toggles or filter chips.
- **Surface & Depth:** Depth achieved primarily through tonal surface stepping (Canvas → Surface 1 → Surface 2) and hairline borders rather than heavy drop shadows. Subtle elevation shadows used only on sticky navigation, floating modals (Privacy Centre), and interactive card hover states.

### 3.4 Iconography & Illustration Strategy (`DD-007`)
- **Iconography:** Consistent `1.5px` stroke minimalist geometric line icons (e.g., `Lucide` icon set, tree-shaken SVGs), optically aligned with both English and Tamil labels.
- **PK Monogram (`D-008`, `D-041`):** Custom geometric-editorial vector monogram uniting `P` and `K` in a crisp, legible mark that scales down cleanly to `16×16px` favicon size and scales up cleanly for the branded loading screen.
- **Illustration Strategy:** No generic stock vector illustrations. Visual richness comes from the **hero flowing 3D ribbon**, editorial typography, hairline architectural diagrams/dividers, and **owner-approved** authentic project visuals.

---

## 4. Bilingual Design Strategy (English & Tamil) (`D-017`–`D-021`, `D-081`, `D-084`, `D-085`)

Designing for English (`en`, default) and Tamil (`ta`) from day one requires layout resilience rather than late string swapping:

1. **Unicode & Script Rendering:** Full UTF-8 encoding, explicit `lang="en"` / `lang="ta"` on `<html>` (and inline `lang` attributes on mixed-script terms like proper tool names `Figma`, `VS Code`, `React`).
2. **Tamil Line-Height & Vertical Metrics (`DD-004`):** Because Tamil glyphs include upper and lower vowel modifiers (*kombus* and diacritics), tight Latin line-heights cause vertical clipping.
   - English Headings: `line-height: 1.1–1.2` → Tamil Headings: `line-height: 1.3–1.4`.
   - English Body/UI: `line-height: 1.5–1.6` → Tamil Body/UI: `line-height: 1.7–1.8`.
3. **Text Expansion & Wrapping:** Tamil translations are frequently **20%–35% longer** horizontally than equivalent English phrases.
   - Navigation links, CTA buttons, filter chips, and card titles must use flexible widths (`min-width`, `padding`, `flex-wrap`) rather than fixed pixel widths or `white-space: nowrap` traps.
   - Sticky navigation must accommodate expanded Tamil labels cleanly (or collapse gracefully into the drawer at an earlier content-driven breakpoint when Tamil is active).
4. **Complete Bilingual Scope:** Navigation, hero, all 10 sections, form labels, validation errors, character counter text, EmailJS notifications, Privacy Preference Centre, loading/error/empty states, and SEO `<title>` / `<meta description>` / Open Graph metadata.
5. **Owner Review Gate (`PEND-015`):** Machine-generated Tamil strings are **never** treated as final owner-approved copy; all Tamil copy requires explicit review and sign-off by Priyadarshini K.

---

## 5. Performance-Aware Creative Direction (`D-052`, `D-065`–`D-070`, `D-091`)

Every visual choice is engineered for a **Static React + Vite + TypeScript + Tailwind CSS** bundle hosted on **GitHub Pages**:

- **3D Ribbon Performance Budget (`DD-008`):**
  - Use a lightweight procedural geometry/shader (no multi-megabyte `.glb` downloads) loaded asynchronously via dynamic `import()` so the Hero text, CTAs, and navigation achieve fast First Contentful Paint (FCP) and Largest Contentful Paint (LCP).
  - Cap `devicePixelRatio` (`Math.min(window.devicePixelRatio, 1.5)` on mobile, `2` on desktop).
  - Pause the WebGL render loop automatically when the hero scrolls out of viewport (`IntersectionObserver`) or when the browser tab is hidden (`visibilitychange`).
  - Fall back automatically to a lightweight static SVG/CSS editorial ribbon when WebGL is unavailable, `prefers-reduced-motion: reduce` is active, manual animations are disabled, or the device signals low capability.
- **Animation Discipline:** Animate only GPU-composited properties (`transform`, `opacity`); avoid layout-thrashing animations (`width`, `height`, `top`, `left`).
- **Media & Font Optimization:** Serve responsive `WebP`/`AVIF` copies (keeping owner originals untouched per `D-094`), explicit `width`/`height` attributes to prevent CLS, native `loading="lazy"` for below-the-fold images, and subsetted WOFF2 fonts (with Tamil font loaded cleanly on demand or via unicode-range splitting so English-only visitors don't pay unnecessary Tamil font weight).

---

## 6. Design Decision Register (`DD-001`–`DD-012`)

> **Governance Rule:** Entries `DD-001`–`DD-012` were explicitly approved by Priyadarshini K. at `PORT-001` sign-off (2026-12-21).

| Decision ID | Design Subject | Proposed Direction | Reasoning | Alternatives Considered | Accessibility Impact | Performance Impact | Status | Owner Approval Required |
|---|---|---|---|---|---|---|---|---|
| `DD-001` | Dark Theme Surface & Emerald Palette | Deep obsidian `#090B0E` canvas, `#11151B` cards, `#F3F5F7` text, `#10B981` CTA / `#34D399` emerald text accents | Eliminates pure-black halation while giving futuristic depth and editorial legibility | Pure `#000000` OLED black; neon green `#00FF88` | Targets ≥ 4.5:1 text contrast & ≥ 3:1 UI contrast (WCAG 2.2 AA) | Neutral (CSS custom properties) | `APPROVED` | Approved (2026-12-21) |
| `DD-002` | Light Theme Surface & Emerald Palette | Warm alabaster `#F8F9F7` canvas, `#FFFFFF` cards, `#111418` ink text, `#047857` deep botanical emerald accents | Preserves editorial print warmth and prevents washed-out bright emerald text on light backgrounds | Stark `#FFFFFF` canvas with bright `#10B981` text (fails AA contrast) | Prevents low-contrast green-on-white failures; targets WCAG 2.2 AA | Neutral (CSS custom properties) | `APPROVED` | Approved (2026-12-21) |
| `DD-003` | English Typography Pairing | Editorial serif display (`Instrument Serif` or `Playfair Display`) + modern sans-serif UI/body (`Plus Jakarta Sans`) | Directly embodies Hybrid Futuristic + Editorial identity (`D-009`, `D-016`) | Geometric sans-only (`Inter` only); slab-serif pairing | High legibility for body text; crisp display hierarchy | Low (~40–70 KB subsetted WOFF2 total) | `APPROVED` | Approved (2026-12-21) |
| `DD-004` | Tamil Typography & Metric Adaptation | `Noto Serif Tamil` (display) + `Noto Sans Tamil` (UI/body) with `[lang="ta"]` line-height `1.35` (headings) / `1.7` (body) | Prevents Tamil diacritic/kombu clipping and preserves editorial parity across scripts | System fallback Tamil fonts only (inconsistent cross-OS rendering) | High readability for Tamil readers; eliminates glyph overlap | Low with unicode-range / on-demand subset loading | `APPROVED` | Approved (2026-12-21) |
| `DD-005` | Spacing, Grid & Content Breakpoints | `4px`/`8px` rhythm, `1280px` max container, 12/8/4-col grid, content-driven breakpoints (`640px`, `900px`, `1200px`, `1440px`) | Supports editorial whitespace and adapts gracefully to Tamil text expansion | Fixed Bootstrap-style device breakpoints | Predictable reading measure (`60–68ch`) improves cognitive accessibility | Neutral (pure CSS Grid/Flexbox) | `APPROVED` | Approved (2026-12-21) |
| `DD-006` | Border, Radius & Surface System | `1px` hairline structural borders, controlled radii (`4/8/12–16px`), tonal surface stepping over heavy shadows | Communicates luxury editorial restraint and avoids generic glassmorphism clutter | Heavy frosted glassmorphism + large diffuse shadows | Clear visual boundaries for cards/inputs aid low-vision users | Positive (avoids costly `backdrop-filter` GPU compositing) | `APPROVED` | Approved (2026-12-21) |
| `DD-007` | Iconography & PK Monogram System | `1.5px` stroke minimalist geometric line icons (`Lucide`) + bespoke scalable vector `PK` monogram | Clean, cohesive visual language across nav, cards, favicon, and branded loader | Filled heavy icons; multi-color stock illustrations | Crisp recognition at small sizes; paired with `aria-hidden` or visible labels | Positive (tiny tree-shaken inline SVGs) | `APPROVED` | Approved (2026-12-21) |
| `DD-008` | Hero 3D Ribbon Implementation Strategy | Lightweight procedural 3D ribbon (lazy-loaded WebGL/Three.js) with viewport pause + static editorial SVG/CSS fallback | Delivers futuristic signature centerpiece without heavy `.glb` payload or LCP penalty | Heavy pre-baked 3D model; video loop; 2D-only hero | Full `prefers-reduced-motion` + manual toggle + `aria-hidden` decorative marking | Controlled (async chunk, capped DPR, offscreen pause) | `APPROVED` | Approved (2026-12-21) |
| `DD-009` | Hero 5-CTA Visual Hierarchy | Tier 1 Primary Buttons (`View My Work`, `Let's Collaborate`) prominently grouped; Tier 2 Secondary inline utility links/pills (`Download Resume`, `Explore My Skills`, `Contact Me`) below | Prevents 5 equal buttons from causing choice paralysis while keeping all 5 approved CTAs immediately accessible (`D-026`, `D-027`) | 5 equal-weight buttons in one row; hiding secondary CTAs in menu | Clear focus order, ≥ 44×44px touch targets on mobile | Neutral | `APPROVED` | Approved (2026-12-21) |
| `DD-010` | Empty & Pending Content Architecture | Graceful, owner-approved editorial "Curating / Coming Soon" or section-hiding capability for sections awaiting owner assets (`PEND-002`–`PEND-014`) | Guarantees zero fictional placeholders leak into production (`D-064`, `D-093`) while keeping layout cohesive | Lorem ipsum / dummy projects (strictly forbidden by `D-064`) | Meaningful empty-state messaging for screen readers and sighted visitors | Positive | `APPROVED` | Approved (2026-12-21) |
| `DD-011` | Navigation & Utility Control Layout | Sticky header with PK monogram (left), concise section links (center), and utility cluster (EN/TA switcher, Theme toggle, Motion toggle, Mobile drawer trigger) (right) | Keeps all global controls (`D-013`, `D-019`, `D-051`) discoverable in one predictable bar | Floating bottom dock; hidden hamburger-only nav on desktop | Keyboard-first tab order, skip-to-content link, clear `aria-pressed`/`aria-expanded` states | Neutral | `APPROVED` | Approved (2026-12-21) |
| `DD-012` | Branded Loading Experience Duration | Non-blocking or ultra-brief (`≤ 400–600ms` max, skippable/bypassed under reduced motion) PK monogram reveal that never delays real content unnecessarily | Satisfies `D-042` premium branded loader without hurting LCP or frustrating repeat visitors | Multi-second forced splash screen (harms UX and Core Web Vitals) | Bypassed under `prefers-reduced-motion`; `aria-live="polite"` status | Positive (protects LCP and FCP) | `APPROVED` | Approved (2026-12-21) |
