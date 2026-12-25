import { useEffect, useRef } from 'react';
import { useMotion } from '@/features/motion/MotionProvider';

/**
 * Refined dual-layer creative-studio cursor (PORT-030).
 * Retains the warm ambient spotlight aura and pairs it with a damped precision
 * hairline ring that expands subtly over interactive elements (<a>, <button>).
 * Automatically disabled on touch devices and when reduced motion is active.
 */
export function SpotlightCursor() {
  const { isReduced } = useMotion();
  const haloRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isReduced || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    if (!window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    const halo = haloRef.current;
    const ring = ringRef.current;
    if (!halo || !ring) {
      return;
    }

    let rafId = 0;
    let targetX = -999;
    let targetY = -999;
    let haloX = -999;
    let haloY = -999;
    let ringX = -999;
    let ringY = -999;
    let active = false;
    let hoveringInteractive = false;

    const animate = () => {
      haloX += (targetX - haloX) * 0.12;
      haloY += (targetY - haloY) * 0.12;
      ringX += (targetX - ringX) * 0.24;
      ringY += (targetY - ringY) * 0.24;

      halo.style.transform = `translate3d(${String(haloX - 210)}px, ${String(haloY - 210)}px, 0)`;
      const scale = hoveringInteractive ? 1.55 : 1;
      ring.style.transform = `translate3d(${String(ringX - 15)}px, ${String(ringY - 15)}px, 0) scale(${String(scale)})`;

      if (
        Math.abs(targetX - haloX) > 0.4 ||
        Math.abs(targetY - haloY) > 0.4 ||
        Math.abs(targetX - ringX) > 0.2 ||
        Math.abs(targetY - ringY) > 0.2
      ) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;

      const el = event.target instanceof Element ? event.target : null;
      const isInteractive = Boolean(el?.closest('a, button, [role="button"], input, textarea'));
      if (isInteractive !== hoveringInteractive) {
        hoveringInteractive = isInteractive;
        ring.style.borderColor = isInteractive
          ? 'var(--color-accent-primary)'
          : 'var(--color-border-strong)';
        ring.style.backgroundColor = isInteractive ? 'var(--color-accent-subtle)' : 'transparent';
      }

      if (!active) {
        active = true;
        haloX = targetX;
        haloY = targetY;
        ringX = targetX;
        ringY = targetY;
        halo.style.opacity = '1';
        ring.style.opacity = '0.85';
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const onPointerLeave = () => {
      active = false;
      halo.style.opacity = '0';
      ring.style.opacity = '0';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isReduced]);

  if (isReduced) {
    return null;
  }

  return (
    <>
      <div
        ref={haloRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-30 hidden h-[420px] w-[420px] rounded-full opacity-0 transition-opacity duration-500 lg:block"
        style={{
          background: 'radial-gradient(circle, var(--color-spotlight) 0%, transparent 66%)',
          willChange: 'transform',
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden h-[30px] w-[30px] rounded-full border border-[var(--color-border-strong)] opacity-0 transition-[opacity,border-color,background-color] duration-200 lg:block"
        style={{ willChange: 'transform' }}
      />
    </>
  );
}
