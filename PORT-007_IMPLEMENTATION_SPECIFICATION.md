# PORT-007 IMPLEMENTATION SPECIFICATION — Cinematic 3D Hero Ribbon & Motion Engineering

**Document ID:** `DOC-PORT007-001`  
**Prompt ID:** `PORT-007-001`  
**Phase:** `PORT-007`  
**Status:** `VERIFIED (AUTOMATED & BUILD) / MANUAL BROWSER WEBGL QA PENDING`  
**Last Updated:** 2026-12-21  
**Baseline:** `PORT-000`–`PORT-006` (`APPROVED`; EmailJS live delivery `BLOCKED` on `PEND-013`, GA4 ID `PEND-012`, full WCAG audit pending)  

---

## 1. 3D Technology Selection (`three@0.188.0`)

- **Selected Library:** Direct **Three.js** (`three@0.188.0` + `@types/three@0.187.0` devDependency) — **not** React Three Fiber / Drei.
- **Rationale:** The hero contains a single procedural flowing ribbon sculpture. Direct Three.js avoids React reconciler overhead, eliminates overlapping 3D packages, gives deterministic GPU disposal control (`geometry.dispose()`, `material.dispose()`, `renderer.dispose()`), and isolates cleanly into a single async Vite chunk via `React.lazy()`.
- **Security:** `npm audit` = `0 vulnerabilities` across 280 packages.

---

## 2. Creative & Technical Architecture

1. **Capability & Eligibility Gate (`src/features/hero3d/capabilities.ts`):**
   - Evaluates `isReduced` (from existing `MotionProvider`), `viewportWidth`, `isSaveDataEnabled()`, and `isWebGlSupported()`.
   - Responsive tiers: Mobile (`< 640px`) → `'fallback'` (static editorial SVG for superior scrolling/battery); Tablet (`640–899px`) → `'tablet'` (`64×10` segments, DPR `≤ 1.5`); Desktop (`≥ 900px`) → `'desktop'` (`96×14` segments, DPR `≤ 2`).
2. **Progressive Stage & Silent Fallback (`src/features/hero3d/HeroRibbonStage.tsx` + `Hero3dErrorBoundary.tsx`):**
   - Preserves `HeroRibbonVisual.tsx` (static editorial SVG) as immediate zero-CLS fallback and sole visual whenever `isReduced`, mobile `< 640px`, `saveData`, WebGL unsupported, chunk load failure, init failure, or context loss occurs.
   - Never displays raw technical error UI or duplicate visuals.
3. **Procedural Flowing Ribbon (`src/features/hero3d/RibbonScene.tsx`):**
   - Parametric twisted S-curve ribbon (`BufferGeometry`) + subtle emerald accent edge curve (`THREE.Line`) with soft 3-point studio lighting (ambient + key + emerald rim). Zero particles, zero bloom, zero clutter, zero text in 3D.
   - **Dual-Theme Adaptation (In-Place):** Updates material color, emissive tint, edge color, and studio lighting dynamically between *Obsidian Atelier* (Dark) and *Alabaster Editorial* (Light) without recreating the WebGL context.
   - **Subtle Pointer & Motion Behaviour:** Slow meditative ambient float + damped pointer-follow tilt (`lerp`, pointer-fine devices only, returning smoothly to resting pose on `pointerleave`).
   - **Lifecycle & Resource Hygiene:** Pauses `requestAnimationFrame` when offscreen (`IntersectionObserver`) or tab hidden (`visibilitychange`); listens to `webglcontextlost` to switch seamlessly to SVG fallback; removes all listeners/observers and disposes all GPU buffers/materials/renderer on unmount.
   - **Accessibility:** Decorative canvas strictly marked `aria-hidden="true"`, `tabIndex={-1}`, zero keyboard traps, zero interference with hero heading/CTAs.
