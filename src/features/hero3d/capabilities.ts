export type Hero3dTier = 'fallback' | 'tablet' | 'desktop';

interface NetworkInformationLike {
  readonly saveData?: boolean;
}

export function getHero3dTier(viewportWidth: number): Hero3dTier {
  if (viewportWidth < 640) {
    return 'fallback';
  }
  if (viewportWidth < 900) {
    return 'tablet';
  }
  return 'desktop';
}

export function isSaveDataEnabled(): boolean {
  if (typeof navigator === 'undefined') {
    return false;
  }
  const navWithConnection = navigator as Navigator & {
    readonly connection?: NetworkInformationLike;
  };
  return Boolean(navWithConnection.connection?.saveData);
}

export function isPointerFineDevice(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(pointer: fine)').matches;
}

export function isWebGlSupported(): boolean {
  if (typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const context =
      canvas.getContext('webgl2', { powerPreference: 'low-power' }) ??
      canvas.getContext('webgl', { powerPreference: 'low-power' });
    return Boolean(context);
  } catch {
    return false;
  }
}

export interface Hero3dEligibilityInput {
  readonly isReduced: boolean;
  readonly viewportWidth: number;
  readonly webglSupported: boolean;
  readonly saveData: boolean;
}

/**
 * Determines whether the lazy-loaded 3D ribbon should activate or remain on the
 * approved static editorial SVG fallback (HeroRibbonVisual).
 */
export function shouldEnableHero3d({
  isReduced,
  viewportWidth,
  webglSupported,
  saveData,
}: Hero3dEligibilityInput): boolean {
  if (isReduced || saveData || !webglSupported) {
    return false;
  }
  return getHero3dTier(viewportWidth) !== 'fallback';
}
