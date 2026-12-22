# PORT-007 PERFORMANCE & MOTION REPORT

**Document ID:** `DOC-PORT007-PERF-001`  
**Prompt ID:** `PORT-007-001`  
**Phase:** `PORT-007`  
**Last Updated:** 2026-12-21  

---

## 1. Measured Production Bundle Comparison (`PORT-006` vs. `PORT-007`)

| Asset Chunk | `PORT-006` (Before) | `PORT-007` (After) | Delta | Loading Behaviour |
|---|---|---|---|---|
| `dist/index.html` | `2.57 kB` (`0.95 kB` gzip) | `2.57 kB` (`0.95 kB` gzip) | `0 B` | Critical initial HTML |
| `dist/assets/index-*.css` | `32.94 kB` (`7.03 kB` gzip) | `32.96 kB` (`7.04 kB` gzip) | `+0.01 kB` gzip | Critical stylesheet |
| `dist/assets/react-*.js` | `12.35 kB` (`4.34 kB` gzip) | `12.35 kB` (`4.34 kB` gzip) | `0 B` | React vendor chunk |
| `dist/assets/index-*.js` | `332.21 kB` (`95.38 kB` gzip) | `335.10 kB` (`96.70 kB` gzip) | **`+1.32 kB` gzip** | Main app bundle (hero renders immediately) |
| `dist/assets/RibbonScene-*.js` | *(not present)* | `538.20 kB` (`134.62 kB` gzip) | Async isolated chunk | **Lazy-loaded ONLY** when WebGL + motion + viewport `≥ 640px` + `!saveData` |

> **Key Performance Finding:** Visitors on mobile (`< 640px`), `prefers-reduced-motion`, manual Motion Off, `saveData`, or WebGL-unavailable browsers download **0 bytes** of Three.js and experience near-zero main-bundle impact (`+1.32 kB` gzip for the stage + capability gate).

---

## 2. Automated vs. Manual Browser QA Separation

- **Verified Automatically (Vitest / jsdom + Vite Build):**
  - `9` test files, `40/40` tests passing (`hero3d.test.tsx`: responsive tiers, eligibility gates, reduced-motion/WebGL fallback, `Hero3dErrorBoundary`, `RibbonScene` init failure recovery, Hero CTA integrity).
  - `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run build`, `npm audit` (`0 vulnerabilities`).
- **Remaining Manual Real-Browser QA (Not Claimed from jsdom):**
  - Visual inspection of WebGL 3D ribbon lighting, reflections, and Dark/Light theme transitions in live Chrome, Edge, Firefox, and Safari.
  - Real-device GPU frame-rate / battery check on tablet (`640–899px`) and desktop (`≥ 900px`), plus mobile (`< 640px`) SVG fallback verification.
  - WebGL context-loss recovery test via browser DevTools (`WEBGL_lose_context`).
  - Full WCAG 2.2 AA browser, axe, and screen-reader audit (scheduled for final QA phase).
