# PORT-010 ACCESSIBILITY AUDIT REPORT — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-PORT010-A11Y-001`  
**Phase:** `PORT-010` (SEO, Accessibility & Performance Audit)  
**Prompt ID:** `PORT-010-001`  
**Audit Date:** 2026-12-21  
**Target Standard:** WCAG 2.2 Level AA  

---

## 1. Executive Summary & Honest Compliance Boundary

| Audit Method | Environment | Result | Scope Covered |
|---|---|---|---|
| **Lighthouse 13.9.1 Accessibility (axe-core engine)** | HeadlessChrome `159.0.0.0`, Local `vite preview` (Desktop) | **`100 / 100`** (`0` automated violations) | Color contrast, ARIA validity, labels, document title/lang, landmarks, heading order, button/link names |
| **Lighthouse 13.9.1 Accessibility (axe-core engine)** | HeadlessChrome `159.0.0.0`, Local `vite preview` (Mobile) | **`100 / 100`** (`0` automated violations) | Mobile DOM semantics, touch target basics, contrast, labels, ARIA |
| **Automated Unit / Integration & Contrast Tests** | Vitest `5.1.2` + Testing Library (`12` files, `52/52` pass) | **`PASS`** (`6/6` contrast ratio tests, keyboard/Escape/ARIA tests) | Exact WCAG contrast math (`contrast.test.ts`), keyboard/Escape traps, live regions, bilingual labels |
| **Manual Assistive-Technology & Screen-Reader Audit** | NVDA / VoiceOver / TalkBack / Physical Devices | **`NOT VERIFIED`** (Retained Open Blocker) | Real screen-reader announcements in English & Tamil, high-contrast/forced-colors OS modes, 200%/400% visual zoom inspection |

> **Governance Statement:** Automated Lighthouse (`100/100`) and unit/contrast tests demonstrate strong baseline alignment with WCAG 2.2 AA, **but automated tools cannot prove full WCAG 2.2 AA compliance**. Full WCAG 2.2 AA compliance remains **`NOT VERIFIED`** until manual keyboard-only walkthroughs and live screen-reader testing (NVDA / VoiceOver in English and Tamil) are completed prior to production release.

---

## 2. Structured WCAG 2.2 AA Evaluation

### 2.1 Semantic Structure & Landmarks
- **Single Primary `<h1>`:** Verified (`Priyadarshini K.` in `HeroSection.tsx`); no skipped heading levels (`h1` → `h2` → `h3`).
- **Landmark Regions:** `<header>`, `<nav aria-label="...">`, `<main id="main-content">`, `<section aria-labelledby="...">`, `<footer>`, and `<aside>` (consent banner) are properly structured.
- **Skip Navigation:** `<a href="#main-content">` skip-to-content link is first focusable element in `Header.tsx`, visually revealed on keyboard focus.

### 2.2 Keyboard Navigation & Focus Management
- **All Controls Reachable:** Sticky nav links, `LanguageToggle`, `ThemeToggle`, `MotionToggle`, mobile menu button, Hero CTAs, Project category filters, expandable Case Study accordions, Contact form inputs/submit, Privacy banner/modal controls, and `BackToTop` are native `<button>`/`<a>`/`<input>`/`<textarea>` elements.
- **Visible Focus Indicators:** Global `:focus-visible` emerald outline defined in design tokens (`PORT-003`).
- **Escape Handling:** Mobile navigation drawer (`Header.tsx`) and Privacy modal (`PrivacyPreferenceCentre.tsx`) close cleanly on `Escape`.
- **Contact Form Error Focus:** On invalid submit, focus programmatically moves to the first invalid field (`ContactSection.tsx`) and errors announce via `role="alert"` / `aria-describedby`.
- **No Keyboard Traps:** Automated checks confirm clean tab traversal; manual full-page Tab/Shift+Tab verification in live browser retained in pre-launch checklist.

### 2.3 Screen-Reader & Bilingual Accessibility
- **Document Language:** `<html lang="en">` updates to `lang="ta"` when switching to Tamil (`LocaleProvider.tsx`), verified in `seo.test.tsx` and `integration.test.tsx`.
- **ARIA Discipline:** Decorative SVGs (`PkMonogram` decorative mode, Lucide icons) use `aria-hidden="true"`; Hero SVG fallback exposes localized `role="img"` + `aria-label`; live character counter and form statuses use `aria-live="polite"` / `role="alert"`.
- **Tamil Typography Safeguards:** `[lang="ta"]` uses `Noto Serif Tamil` / `Noto Sans Tamil` with increased line-heights (`1.35` headings / `1.72` body), zero `text-transform: uppercase`, and zero artificial letter-spacing (`DD-004`, `DD-005`).

### 2.4 Visual & Contrast Accessibility
- **Verified Contrast Math (`src/test/contrast.test.ts`):**
  - Obsidian Atelier (Dark): Primary text `#F3F5F7` on `#090B0E` (`17.6:1`), Emerald CTA `#06130D` on `#10B981` (`7.89:1` AAA), Accent text `#34D399` on `#090B0E` (`10.2:1`).
  - Alabaster Editorial (Light): Primary text `#111418` on `#F8F9F7` (`17.5:1`), Botanical Emerald `#047857` on `#FFFFFF` (`5.48:1` AA).
- **Non-Colour Indicators:** Form errors use both icon + text + border; active nav items use background surface + `aria-current="location"`; disabled upcoming nav items use `aria-disabled="true"` + tooltip title.

### 2.5 Motion & 3D Accessibility
- **Reduced Motion:** `MotionProvider` honors `prefers-reduced-motion: reduce` and manual `MotionToggle` (`reduced` / `full`).
- **3D WebGL Fallback:** When `prefers-reduced-motion`, manual `reduced`, `saveData`, mobile viewport, or WebGL unsupported is active, `HeroRibbonStage.tsx` renders the static `HeroRibbonVisual.tsx` SVG fallback and loads `0 B` of Three.js.
- **No Forced Autoplay / Flashing:** Ambient 3D motion is damped and subtle; `0` flashing or strobing elements.

---

## 3. Retained Open Accessibility Gates (Pre-Production)

1. Manual NVDA (Windows) and VoiceOver (macOS/iOS) walkthrough in **both English and Tamil**.
2. Manual live-browser 200% text-resize and 400% zoom reflow inspection across Desktop and Mobile.
3. Manual focus-visible contrast check in Windows High Contrast / `forced-colors` mode.
4. Owner review of Tamil accessible labels (`PEND-015`).
