import { useRef } from 'react';
import type { PointerEvent, ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface MagneticProps {
  readonly children: ReactNode;
  readonly strength?: number;
  readonly className?: string;
}

/**
 * Tactile GPU-accelerated magnetic CTA wrapper (PORT-030).
 * Gently attracts fine-pointer desktop controls toward the cursor; automatically
 * bypassed on touch devices and when reduced motion is active.
 */
export function Magnetic({ children, strength = 0.22, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  const isDisabled = () => {
    if (typeof window === 'undefined') {
      return true;
    }
    if (document.documentElement.getAttribute('data-motion') === 'reduced') {
      return true;
    }
    if (
      typeof window.matchMedia === 'function' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        !window.matchMedia('(pointer: fine)').matches)
    ) {
      return true;
    }
    return false;
  };

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (isDisabled() || !ref.current) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;
    ref.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn(
        'inline-flex transition-transform duration-300 ease-[var(--ease-cinematic)] will-change-transform',
        className,
      )}
    >
      {children}
    </div>
  );
}
