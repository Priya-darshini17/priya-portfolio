# PORT-008 CROSS-DEVICE & CROSS-BROWSER QA REPORT

**Document ID:** `DOC-PORT008-QA-001`  
**Prompt ID:** `PORT-008-001`  
**Phase:** `PORT-008`  
**Last Updated:** 2026-12-21  

---

## 1. Environment & Honest Verification Separation

- **Automated Verification (`VERIFIED`):** `10` Vitest test files, `44/44` tests passing (jsdom), `tsc -b --noEmit` (`0`), `eslint .` (`0` errors), `prettier --check .` (`0`), `vite build` (`0`), `npm audit` (`0 vulnerabilities`, 280 packages).
- **Detected Host Browsers (Windows):**
  - Google Chrome `159.0.8154.110`
  - Microsoft Edge `159.0.4402.72`
  - Mozilla Firefox `144.0.2`
  - Safari: **Not available on Windows host** (requires macOS / iOS physical device).
- **Live Browser & Physical Device Visual / WebGL QA:** **`NOT VERIFIED`** in this automated CLI turn — jsdom tests do **not** prove live WebGL rendering, GPU frame rate, or physical mobile touch ergonomics. The pre-production live-browser QA gate remains explicitly **`BLOCKED`**.

---

## 2. Mandatory Manual Browser & Physical-Device QA Checklist (Pre-Production Gate)

Run `npm run preview` locally and execute in Chrome `159`, Edge `159`, Firefox `144`, and macOS/iOS Safari:

1. **Viewport Sweep (`320`, `360`, `375`, `390`, `414`, `430`, `640`, `768`, `820`, `900`, `1024`, `1194`, `1280`, `1366`, `1440`, `1600`, `1920`):** Confirm `document.documentElement.scrollWidth <= window.innerWidth` in both EN and TA, both Dark and Light themes.
2. **3D Hero WebGL QA (`PORT-007` retained gate):**
   - Verify procedural ribbon renders smoothly at `≥ 640px` in Dark (*Obsidian Atelier*) and Light (*Alabaster Editorial*) themes without WebGL context recreation on theme toggle.
   - Verify mobile (`< 640px`) serves static SVG fallback with `0 B` `RibbonScene` chunk in Network tab.
   - Verify OS `prefers-reduced-motion: reduce` and manual `MotionToggle` switch to static SVG fallback.
   - Trigger `WEBGL_lose_context` in DevTools console and verify silent fallback to SVG with zero broken UI.
   - Scroll past Hero and switch tabs to confirm animation loop pauses (CPU/GPU drops to idle).
3. **Tamil Typography Inspection:** Inspect `Noto Serif Tamil` & `Noto Sans Tamil` glyph rendering and vowel diacritics (*kombus*) across all headings, nav drawer, filter chips, form labels, and footer at `320px` and `1280px`.
4. **Live EmailJS & GA4 (Once `PEND-012`/`PEND-013` Configured):** Verify real owner email delivery and consent-gated GA4 script loading.
