import { useState } from 'react';
import { HeroRibbonVisual } from '@/components';
import { useMotion } from '@/features/motion/MotionProvider';
import { isSaveDataEnabled, isWebGlSupported } from './capabilities';

export interface HeroRibbonStageProps {
  readonly caption?: string;
  readonly className?: string;
}

/**
 * Progressive-enhancement Hero visual stage (PORT-030 Addendum).
 * - When WebGL & motion are enabled, defers to the single persistent
 *   EmeraldUniverseStage WebGL canvas (avoiding duplicate WebGL contexts and
 *   duplicate mobile 2D/3D visuals) and provides a clean open framing viewport.
 * - When reduced-motion, saveData, or non-WebGL is active, renders the bespoke
 *   HeroRibbonVisual SVG fallback with zero CLS.
 */
export function HeroRibbonStage({ caption, className }: HeroRibbonStageProps) {
  const { isReduced } = useMotion();
  const [webglSupported] = useState<boolean>(() => isWebGlSupported());
  const [saveData] = useState<boolean>(() => isSaveDataEnabled());

  const universe3dActive = !isReduced && !saveData && webglSupported;

  if (!universe3dActive) {
    return (
      <HeroRibbonVisual {...(caption ? { caption } : {})} {...(className ? { className } : {})} />
    );
  }

  // Open spatial viewport revealing Chapter 0 of the persistent Emerald Spatial Universe
  return (
    <div
      data-testid="hero-3d-canvas-host"
      className="pointer-events-none relative min-h-[220px] w-full sm:min-h-[340px] lg:min-h-[540px]"
    >
      {caption && <span className="sr-only">{caption}</span>}
    </div>
  );
}
