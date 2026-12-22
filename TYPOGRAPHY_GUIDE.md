# TYPOGRAPHY GUIDE — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-TYPO-001`  
**Phase:** `PORT-003` (Design System & Component Foundation)  
**Status:** `VERIFIED — AWAITING OWNER APPROVAL`  
**Last Updated:** 2026-12-21  
**Traceability:** `D-016`–`D-021`, `DD-003`, `DD-004`, `ISS-007`  

---

## 1. Approved Font Stack & Licensing

All four fonts are distributed under the **SIL Open Font License 1.1 (OFL-1.1)** (free for commercial and personal web use, self-hosting permitted):

| Role | English (`lang="en"`) | Tamil (`lang="ta"`) | Loaded Weights | Fallback Stack |
|---|---|---|---|---|
| **Editorial Display (`--font-display`)** | `Instrument Serif` | `Noto Serif Tamil` | EN: `400` (+ italic); TA: `500, 600` | `Georgia, 'Times New Roman', serif` |
| **Modern Sans / UI (`--font-body`)** | `Plus Jakarta Sans` | `Noto Sans Tamil` | EN: `400, 500, 600, 700`; TA: `400, 500, 600` | `system-ui, -apple-system, sans-serif` |

- **Loading Strategy:** Loaded via preconnected Google Fonts CSS2 stylesheet (`display=swap`) in `index.html` with only the exact required weights. Google Fonts serves `unicode-range` subsetted `.woff2` files automatically, so English-only visitors do not download Tamil glyphs. Self-hosting via `@fontsource` remains an optional future optimization if strict zero-third-party-font CSP is desired.

---

## 2. Responsive Type Scale (`src/styles/tokens.css` & `src/styles/index.css`)

| Utility Class | Token | Fluid Size | Weight | EN Line-Height | TA Line-Height (`[lang="ta"]`) | EN Tracking |
|---|---|---|---|---|---|---|
| `.type-display` | `--text-display` | `clamp(2.75rem, 5.5vw, 4.5rem)` | `400` | `1.06` | `1.30` | `-0.02em` |
| `.type-h1` | `--text-h1` | `clamp(2.25rem, 4.2vw, 3.5rem)` | `400` | `1.16` | `1.35` | `-0.015em` |
| `.type-h2` | `--text-h2` | `clamp(1.875rem, 3.2vw, 2.75rem)` | `400` | `1.16` | `1.35` | `-0.015em` |
| `.type-h3` | `--text-h3` | `clamp(1.375rem, 2vw, 1.75rem)` | `600` | `1.30` | `1.48` | `0` |
| `.type-h4` | `--text-h4` | `clamp(1.125rem, 1.4vw, 1.25rem)` | `600` | `1.30` | `1.48` | `0` |
| `.type-body-lg` | `--text-body-lg` | `clamp(1.0625rem, 1.3vw, 1.25rem)` | `400` | `1.60` | `1.72` | `0` |
| `.type-body` | `--text-body` | `1rem` (`16px`) | `400` | `1.60` | `1.72` | `0` |
| `.type-body-sm` | `--text-body-sm` | `0.875rem` (`14px`) | `400–500` | `1.60` | `1.72` | `0` |
| `.type-caption` | `--text-caption` | `0.75rem` (`12px`) | `500` | `1.25` | `1.45` | `+0.08em` (EN eyebrow only) |

- **Maximum Reading Measure:** `.prose-measure` constrains long-form text to `65ch` (`--measure-prose`).

---

## 3. Tamil Typography Safeguards (`ISS-007`)

- `[lang="ta"]` automatically switches `--font-display` and `--font-body` to `Noto Serif Tamil` / `Noto Sans Tamil`.
- Line-heights automatically expand (`1.30–1.35` headings, `1.72` body) to prevent upper/lower Tamil vowel diacritic (*kombu*) clipping.
- `[lang="ta"] .uppercase` disables `text-transform: uppercase` and forces `letter-spacing: 0` so Tamil glyphs never disconnect.
- **Verification Note:** Tamil Unicode rendering and `<html lang="ta">` switching are verified in `src/test/components.test.tsx` and `src/test/providers.test.tsx`; visual browser glyph inspection on real desktop/mobile browsers will be performed during `PORT-004`/`PORT-005` visual QA once owner-approved Tamil copy (`PEND-015`) is integrated.
