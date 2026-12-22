import { Component } from 'react';
import type { ReactNode } from 'react';

export interface Hero3dErrorBoundaryProps {
  readonly fallback: ReactNode;
  readonly children: ReactNode;
}

interface Hero3dErrorBoundaryState {
  readonly hasError: boolean;
}

/**
 * Silently catches lazy 3D chunk or WebGL runtime errors and falls back to the
 * approved static editorial SVG ribbon without displaying any error UI.
 */
export class Hero3dErrorBoundary extends Component<
  Hero3dErrorBoundaryProps,
  Hero3dErrorBoundaryState
> {
  public override state: Hero3dErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): Hero3dErrorBoundaryState {
    return { hasError: true };
  }

  public override render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
