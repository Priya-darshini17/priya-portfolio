# DESIGN SYSTEM — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-DS-001`  
**Phase:** `PORT-003` (Design System & Component Foundation)  
**Status:** `VERIFIED — AWAITING OWNER APPROVAL`  
**Last Updated:** 2026-12-21  
**Baseline:** `PORT-000`, `PORT-001` (`DD-001`–`DD-012`), `PORT-002` (`AD-001`–`AD-009`) — ALL `APPROVED`  

---

## 1. System Philosophy & Scope

The Design System translates the approved **Hybrid Futuristic + Editorial** brand direction into reusable, strictly typed, token-driven primitives inside `src/styles/` and `src/components/`.

- **Core Principles:** Semantic CSS custom properties first (never hardcoding hex values inside components), `4px`/`8px` spacing rhythm, `1px` hairline structural borders, tonal surface elevation, `1280px` max content container, and WCAG 2.2 AA contrast targets.
- **Boundary:** `PORT-003` provides tokens, providers (`Theme`, `Locale`, `Motion`), iconography (`lucide-react@1.94.0` + `PkMonogram`), and 17 reusable UI primitives. Portfolio sections, Hero, 3D ribbon, full navigation, and Contact form UI are strictly deferred to `PORT-004+`.

---

## 2. Token Architecture (`src/styles/tokens.css` & `src/styles/index.css`)

| Token Category | CSS Custom Properties | Approved Reference |
|---|---|---|
| **Surfaces & Canvas** | `--color-canvas`, `--color-surface`, `--color-surface-elevated`, `--color-overlay` | `DD-001`, `DD-002` |
| **Typography Ink** | `--color-text-primary`, `--color-text-secondary`, `--color-text-muted` | `DD-001`, `DD-002` |
| **Emerald Accents** | `--color-accent-primary`, `--color-accent-hover`, `--color-accent-active`, `--color-accent-text`, `--color-accent-foreground`, `--color-accent-subtle` | `D-010`, `DD-001`, `DD-002` |
| **Borders & Focus** | `--color-border`, `--color-border-strong`, `--color-border-accent`, `--color-focus-ring`, `--border-width` (`1px`) | `DD-006`, `D-088` |
| **Semantic Status** | `--color-success`/`-bg`, `--color-warning`/`-bg`, `--color-error`/`-bg`, `--color-disabled-bg`/`-text` | `D-049`, `D-087` |
| **Spacing Rhythm** | `--space-1` (`4px`) through `--space-32` (`128px`), `--container-max` (`1280px`), `--touch-target-min` (`44px`) | `DD-005` |
| **Radii & Elevation** | `--radius-xs` (`4px`) → `--radius-xl` (`16px`), `--radius-pill`, `--shadow-subtle`, `--shadow-elevated`, `--shadow-modal` | `DD-006` |
| **Motion Timing** | `--duration-fast` (`140ms`), `--duration-base` (`240ms`), `--duration-slow` (`420ms`), `--ease-standard` (zeroed under reduced motion) | `D-050`–`D-052` |

---

## 3. Iconography & Brand Asset Standards

- **Icons (`DD-007`):** `lucide-react@1.94.0` imported via tree-shaken named imports only, standardized at `strokeWidth={1.5}` and optically aligned at `14px` (inline links), `16px` (form controls/small indicators), `18px` (icon buttons/toggles), and `20px–28px` (status/loading).
- **PK Monogram (`D-008`, `D-041`):**
  - Reusable React SVG component: `src/components/PkMonogram.tsx` (`xs` `24px`, `sm` `32px`, `md` `40px`, `lg` `56px`).
  - Static vector favicon: `public/favicon.svg` linked in `index.html`.
  - Adapts automatically to Dark (`#11151B` / `#F3F5F7` / `#34D399`) and Light (`#FFFFFF` / `#111418` / `#047857`) tokens.

---

## 4. Responsive Layout & Touch Targets

- **Container (`Container.tsx`):** Centered `max-w-[1280px]` with progressive gutters (`20px` mobile → `32px` tablet `sm:` → `40px` laptop `lg:` → `48px` desktop `xl:`).
- **Overflow Prevention:** `html { overflow-x: clip; }` prevents accidental horizontal scrollbars without breaking `position: sticky`.
- **Touch Targets:** Primary interactive primitives (`Button` `md`/`lg`, `IconButton`, `Input`, `Select`, `ThemeToggle`, `LanguageToggle`) enforce `min-h-[44px]` (`44×44px` minimum for icon-only controls).
