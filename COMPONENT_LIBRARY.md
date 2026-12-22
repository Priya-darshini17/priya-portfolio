# COMPONENT LIBRARY — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-COMP-001`  
**Phase:** `PORT-003` (Design System & Component Foundation)  
**Status:** `VERIFIED — AWAITING OWNER APPROVAL`  
**Last Updated:** 2026-12-21  
**Entry Export:** `src/components/index.ts`  

---

## 1. Foundational Component Inventory (17 Primitives)

All components are strictly typed TypeScript React 19 primitives using semantic CSS tokens (`src/styles/tokens.css`), keyboard support, and WCAG 2.2 AA foundational semantics.

| # | Component | File | Variants / Sizes | Key Accessibility & State Behaviour |
|---|---|---|---|---|
| 1 | `PkMonogram` | `src/components/PkMonogram.tsx` | `size`: `xs \| sm \| md \| lg`; `decorative` | `role="img"` + `aria-label` when semantic; `aria-hidden="true"` when decorative |
| 2 | `Button` | `src/components/Button.tsx` | `variant`: `primary \| secondary \| ghost \| link`; `size`: `sm \| md \| lg` | `disabled`, `loading` (`aria-busy`), `leftIcon`/`rightIcon`, `min-h-[44px]` (`md`/`lg`), `:focus-visible` ring |
| 3 | `IconButton` | `src/components/IconButton.tsx` | `variant`: `subtle \| outline \| ghost` | Mandatory `aria-label`, `min-h-[44px] min-w-[44px]` touch target, `disabled` |
| 4 | `Container` | `src/components/Container.tsx` | `as`: any semantic element | `max-w-[1280px]` with responsive gutters (`20/32/40/48px`) |
| 5 | `SectionHeading` | `src/components/SectionHeading.tsx` | `as`: `h1 \| h2 \| h3 \| h4`; `align`: `left \| center` | Optional index + eyebrow + subtitle (`65ch` prose measure); Tamil-safe casing |
| 6 | `Divider` | `src/components/Divider.tsx` | `orientation`: `horizontal \| vertical` | `role="separator"`, `aria-orientation`, `1px` hairline |
| 7 | `Card` | `src/components/Card.tsx` | `variant`: `surface \| elevated`; `padding`: `none \| sm \| md \| lg`; `interactive` | Tonal surface stepping + `1px` hairline border + subtle hover elevation |
| 8 | `Badge` | `src/components/Badge.tsx` | `tone`: `neutral \| emerald \| success \| warning \| error` | Contrast-verified semantic status tones |
| 9 | `TextLink` | `src/components/TextLink.tsx` | `external`, `showExternalIcon` | Automatically enforces `target="_blank"` and `rel="noopener noreferrer"` (`D-098`) |
| 10 | `FormField` | `src/components/FormField.tsx` | `required`, `helperText`, `errorText` | Links `<label htmlFor>`, renders `role="alert"` error or helper text |
| 11 | `Input` | `src/components/Input.tsx` | `validationState`: `default \| error \| success` | `aria-invalid`, `min-h-[44px]`, `disabled`, hairline focus state |
| 12 | `Textarea` | `src/components/Textarea.tsx` | `validationState`: `default \| error \| success`; `rows` | `aria-invalid`, `disabled`, resizable vertical prose input |
| 13 | `Select` | `src/components/Select.tsx` | `validationState`: `default \| error \| success` | Native accessible `<select>`, `min-h-[44px]`, Lucide chevron (`aria-hidden`) |
| 14 | `ThemeToggle` | `src/components/ThemeToggle.tsx` | Custom EN/TA labels via props | Wired to `useTheme()`, dynamic `aria-label`, `aria-pressed`, Sun/Moon icons |
| 15 | `LanguageToggle` | `src/components/LanguageToggle.tsx` | Custom `groupLabel` via props | Wired to `useLocale()`, `role="group"`, `aria-pressed`, `lang="ta"` on `தமிழ்` |
| 16 | `VisuallyHidden` | `src/components/VisuallyHidden.tsx` | — | `.sr-only` screen-reader utility |
| 17 | `LoadingIndicator` | `src/components/LoadingIndicator.tsx` | `size`: `sm \| md \| lg`; `showLabel` | `role="status"`, `aria-live="polite"`, `motion-reduce:animate-none` |

---

## 2. State Providers (`src/features/`)

- **`ThemeProvider` (`src/features/theme/ThemeProvider.tsx`):** OS preference detection → manual Dark/Light switch → `localStorage['pk-theme']` persistence → `data-theme` & `.dark` sync.
- **`LocaleProvider` (`src/features/locale/LocaleProvider.tsx`):** Default `'en'` → `'ta'` switch → `localStorage['pk-locale']` persistence → `<html lang>` sync.
- **`MotionProvider` (`src/features/motion/MotionProvider.tsx`):** Listens to `prefers-reduced-motion: reduce` → manual `'system' | 'reduced' | 'full'` override → `localStorage['pk-motion']` persistence → `data-motion="reduced"` sync.
