# CORE PORTFOLIO SPECIFICATION — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-CORE-001`  
**Phase:** `PORT-004` (Core Portfolio Development)  
**Status:** `VERIFIED — AWAITING OWNER APPROVAL`  
**Last Updated:** 2026-12-21  
**Baseline:** `PORT-000`–`PORT-003` (`APPROVED`), `DD-001`–`DD-012` (`APPROVED`), `AD-001`–`AD-009` (`APPROVED`)  

---

## 1. Implemented Core Portfolio Sections (`PORT-004`)

| # | Section / Module | File | Scope & Verified Behaviour | Pending Owner Content |
|---|---|---|---|---|
| 1 | **Header & Sticky Navigation** | `src/sections/Header.tsx` | Skip-to-content link, `PkMonogram` + `Priyadarshini K.`, all 10 approved nav items (5 live anchors with `useActiveSection` scroll-spy; 5 upcoming sections safely disabled via `aria-disabled="true"` with zero dead links), `LanguageToggle`, `ThemeToggle`, `MotionToggle`, and `Esc`-dismissible responsive mobile drawer | Tamil nav copy sign-off (`PEND-015`) |
| 2 | **Hero Section** | `src/sections/HeroSection.tsx` + `src/components/HeroRibbonVisual.tsx` | Split 7/5 layout: availability badge, `H1` (`Priyadarshini K.`), positioning (`Creative UI/UX Designer & Frontend Developer`), tagline (`Designing meaningful digital experiences.`), 2 Primary CTAs (`View My Work`, `Let's Collaborate`) & 3 Secondary CTAs (`Download Resume`, `Explore My Skills` live `#skills`, `Contact Me`) with safe disabled states for pending/upcoming targets; right-side static editorial SVG ribbon preserving `PORT-007` 3D proportions (zero `three`) | Resume PDF (`PEND-004`), Projects/Contact targets (`PORT-005`/`PORT-006`), WebGL 3D ribbon (`PORT-007`) |
| 3 | **About Me Section** | `src/sections/AboutSection.tsx` | Confirmed factual positioning, Puducherry location, B.Tech AI & DS study context, and freelance/full-time/remote availability; branded `PkMonogram` portrait fallback frame (zero stock images, zero invented bio) | Owner-approved profile photo (`PEND-003`), optional owner-written bio & Tamil sign-off (`PEND-015`) |
| 4 | **Skills Section** | `src/sections/SkillsSection.tsx` | Strictly the 3 approved groups and 8 confirmed skills: Design (`Figma`, `Canva`, `Framer`), Frontend (`JavaScript`, `HTML`, `CSS`, `Tailwind CSS`), Development Tools (`VS Code`). Zero unconfirmed skills (`React`, `Next.js` excluded) and zero invented proficiency percentages | Additional skills only if owner confirms |
| 5 | **Experience Section** | `src/sections/ExperienceSection.tsx` | Vertical chronological `<ol>` timeline architecture ready for verified entries; renders dignified custom branded empty state (`Pending Owner Approval`) while `PEND-014` is pending — zero fabricated jobs | Owner-supplied & approved experience entries (`PEND-014`) |
| 6 | **Education Section** | `src/sections/EducationSection.tsx` | Confirmed academic credential card: `B.Tech — Artificial Intelligence and Data Science`, `Sri Manakula Vinayagar Engineering College`, `Expected Graduation: 2027`, `Currently Studying` — zero invented GPA/awards | Optional details only if owner approves |

---

## 2. Bilingual, Theme, Motion & Responsive Foundations

- **Bilingual (`src/locales/en.ts`, `src/locales/ta.ts`, `src/locales/index.ts`):** TypeScript-enforced dictionary parity (`PortfolioDictionary`) guarantees 0 missing keys between English (`en`, default) and Tamil (`ta`). Switching updates `<html lang>`, persists to `localStorage['pk-locale']`, and applies Tamil typography & line-height safeguards (`ISS-007`). Owner sign-off (`PEND-015`) remains required prior to production launch.
- **Theme & Motion:** Reuses `ThemeProvider` (`Obsidian Atelier` dark / `Alabaster Editorial` light), `MotionProvider` (`prefers-reduced-motion` + manual `MotionToggle`), and `PORT-003` design primitives with zero duplicate styling systems or extra dependencies.
- **Strict Scope Boundary:** Services, Projects/Case Studies, Certifications & Achievements, Freelance showcase, Contact form / EmailJS, GA4 activation, WebGL 3D ribbon (`three`), and public deployment remain strictly deferred to `PORT-005+`.
