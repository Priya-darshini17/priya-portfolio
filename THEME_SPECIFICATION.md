# THEME SPECIFICATION — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-THEME-001`  
**Phase:** `PORT-003` (Design System & Component Foundation)  
**Status:** `VERIFIED — AWAITING OWNER APPROVAL`  
**Last Updated:** 2026-12-21  
**Traceability:** `D-010`–`D-015`, `DD-001`, `DD-002`, `AD-004`  

---

## 1. Dual-Theme Architecture (Zero-Flash)

1. **Pre-Paint Resolution (`index.html`):** An inline blocking `<script>` executes before first paint:
   - Reads `localStorage.getItem('pk-theme')`.
   - Falls back to `window.matchMedia('(prefers-color-scheme: dark)').matches`.
   - Applies `data-theme="dark" | "light"` and toggles `.dark` on `<html>`, eliminating theme flash (FOUC).
2. **Runtime State (`src/features/theme/ThemeProvider.tsx`):** Syncs React state with document attributes and persists manual visitor selections to `localStorage['pk-theme']`.
3. **Accessible Control (`src/components/ThemeToggle.tsx`):** Keyboard-operable `44×44px` icon toggle with dynamic `aria-label` and `aria-pressed`.

---

## 2. Programmatically Verified Contrast Matrix (`src/test/contrast.test.ts`)

All core approved brand anchors (`DD-001`, `DD-002`) were preserved without silent modification and verified programmatically using the WCAG 2.x relative luminance formula (`6/6` contrast tests passing):

### 2.1 Dark Theme — *Obsidian Atelier*
| Semantic Role | Foreground | Background | Measured Ratio | WCAG 2.2 AA Target | Result |
|---|---|---|---|---|---|
| Primary text on Canvas | `#F3F5F7` | `#090B0E` | `18.21:1` | `≥ 4.5:1` | `PASS` |
| Primary text on Surface 1 / 2 | `#F3F5F7` | `#11151B` / `#171C24` | `16.90:1` / `15.57:1` | `≥ 4.5:1` | `PASS` |
| Secondary text on Canvas / Surface 1 | `#B4BCC8` | `#090B0E` / `#11151B` | `10.35:1` / `9.61:1` | `≥ 4.5:1` | `PASS` |
| Muted text on Canvas / Surface 1 | `#939DA9` | `#090B0E` / `#11151B` | `7.17:1` / `6.66:1` | `≥ 4.5:1` | `PASS` |
| Emerald text (`#34D399`) on Canvas / Surface 1 | `#34D399` | `#090B0E` / `#11151B` | `10.42:1` / `9.67:1` | `≥ 4.5:1` | `PASS` |
| **Primary CTA (`#10B981`) with dark ink (`#06130D`)** | `#06130D` | `#10B981` | `7.89:1` | `≥ 4.5:1` | `PASS` |
| Warning / Error text on Canvas | `#FBBF24` / `#F87171` | `#090B0E` | `11.81:1` / `7.27:1` | `≥ 4.5:1` | `PASS` |

> **Important Contrast Finding (Documented):** White `#FFFFFF` text on `#10B981` yields only `2.54:1` (fails WCAG AA). Therefore, Dark Theme primary emerald buttons use `#06130D` (`--color-accent-foreground`) on `#10B981`, preserving the exact approved `#10B981` emerald while achieving `7.89:1` (AAA).

### 2.2 Light Theme — *Alabaster Editorial*
| Semantic Role | Foreground | Background | Measured Ratio | WCAG 2.2 AA Target | Result |
|---|---|---|---|---|---|
| Primary text on Canvas / Surface 1 | `#111418` | `#F8F9F7` / `#FFFFFF` | `17.57:1` / `18.51:1` | `≥ 4.5:1` | `PASS` |
| Secondary text on Canvas / Surface 1 | `#434B56` | `#F8F9F7` / `#FFFFFF` | `8.41:1` / `8.86:1` | `≥ 4.5:1` | `PASS` |
| Muted text on Canvas / Surface 1 | `#59626E` | `#F8F9F7` / `#FFFFFF` | `5.86:1` / `6.17:1` | `≥ 4.5:1` | `PASS` |
| Botanical emerald text (`#047857`) on Canvas / Surface 1 | `#047857` | `#F8F9F7` / `#FFFFFF` | `5.21:1` / `5.48:1` | `≥ 4.5:1` | `PASS` |
| **Primary CTA (`#047857`) with white ink (`#FFFFFF`)** | `#FFFFFF` | `#047857` | `5.48:1` | `≥ 4.5:1` | `PASS` |
| Success / Warning / Error on tinted status bg | `#047857` / `#92400E` / `#B91C1C` | `#ECFDF5` / `#FFFBEB` / `#FEF2F2` | `≥ 5.1:1` | `≥ 4.5:1` | `PASS` |

> **Honest Compliance Boundary:** Token-level math verifies colour contrast foundations; full WCAG 2.2 AA compliance will be audited on rendered pages in real browsers during `PORT-005+`.
