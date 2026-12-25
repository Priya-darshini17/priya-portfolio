import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Hero3dErrorBoundary } from '@/features/hero3d/Hero3dErrorBoundary';
import { isSaveDataEnabled, isWebGlSupported } from '@/features/hero3d/capabilities';
import { useMotion } from '@/features/motion/MotionProvider';
import { useTheme } from '@/features/theme/ThemeProvider';
import type { UniverseTier } from './EmeraldUniverseScene';

const LazyEmeraldUniverseScene = lazy(() => import('./EmeraldUniverseScene'));

function getUniverseTier(viewportWidth: number): UniverseTier {
  if (viewportWidth >= 1024) {
    return 'desktop';
  }
  if (viewportWidth >= 640) {
    return 'tablet';
  }
  return 'mobile';
}

function UniverseFallback() {
  return (
    <div
      aria-hidden="true"
      data-testid="emerald-universe-fallback"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-obsidian-depth"
    >
      <div
        className="absolute top-[10%] right-[8%] h-[420px] w-[420px] rounded-full opacity-35 blur-3xl"
        style={{ background: 'var(--color-studio-glow)' }}
      />
      <div
        className="absolute bottom-[12%] left-[6%] h-[360px] w-[360px] rounded-full opacity-25 blur-3xl"
        style={{ background: 'var(--color-studio-glow)' }}
      />
    </div>
  );
}

/**
 * Progressive-enhancement persistent 3D background stage (PORT-030 Addendum).
 * - Renders ONE single lazy-loaded WebGL scene behind the entire portfolio.
 * - Adapts resolution & geometry across desktop, tablet, and mobile.
 * - Automatically falls back to a lightweight CSS atmospheric backdrop under
 *   prefers-reduced-motion, saveData, or WebGL unavailability/context loss.
 */
export function EmeraldUniverseStage() {
  const { theme } = useTheme();
  const { isReduced } = useMotion();
  const [failed, setFailed] = useState(false);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window === 'undefined' ? 1280 : window.innerWidth,
  );
  const [webglSupported] = useState<boolean>(() => isWebGlSupported());
  const [saveData] = useState<boolean>(() => isSaveDataEnabled());

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const onResize = () => {
      setViewportWidth(window.innerWidth);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleFallback = useCallback(() => {
    setFailed(true);
  }, []);

  if (failed || isReduced || saveData || !webglSupported) {
    return <UniverseFallback />;
  }

  const tier = getUniverseTier(viewportWidth);

  return (
    <Hero3dErrorBoundary fallback={<UniverseFallback />}>
      <Suspense fallback={<UniverseFallback />}>
        <LazyEmeraldUniverseScene theme={theme} tier={tier} onFallback={handleFallback} />
      </Suspense>
    </Hero3dErrorBoundary>
  );
}
