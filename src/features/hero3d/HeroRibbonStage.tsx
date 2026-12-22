import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { HeroRibbonVisual } from '@/components';
import { useMotion } from '@/features/motion/MotionProvider';
import { useTheme } from '@/features/theme/ThemeProvider';
import {
  getHero3dTier,
  isSaveDataEnabled,
  isWebGlSupported,
  shouldEnableHero3d,
} from './capabilities';
import { Hero3dErrorBoundary } from './Hero3dErrorBoundary';

const LazyRibbonScene = lazy(() => import('./RibbonScene'));

export interface HeroRibbonStageProps {
  readonly caption?: string;
  readonly className?: string;
}

/**
 * Progressive-enhancement Hero visual stage (PORT-007).
 * - Preserves HeroRibbonVisual (static editorial SVG) as immediate zero-CLS fallback.
 * - Dynamically imports Three.js ONLY when motion is enabled, viewport >= 640px,
 *   saveData is off, and WebGL is supported.
 * - Never renders duplicate conflicting visuals.
 */
export function HeroRibbonStage({ caption, className }: HeroRibbonStageProps) {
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

  const canRender3d =
    !failed &&
    shouldEnableHero3d({
      isReduced,
      viewportWidth,
      webglSupported,
      saveData,
    });

  const fallbackNode = (
    <HeroRibbonVisual {...(caption ? { caption } : {})} {...(className ? { className } : {})} />
  );

  if (!canRender3d) {
    return fallbackNode;
  }

  const tier = getHero3dTier(viewportWidth);
  if (tier === 'fallback') {
    return fallbackNode;
  }

  return (
    <Hero3dErrorBoundary fallback={fallbackNode}>
      <Suspense fallback={fallbackNode}>
        <LazyRibbonScene theme={theme} tier={tier} onFallback={handleFallback} />
      </Suspense>
    </Hero3dErrorBoundary>
  );
}
