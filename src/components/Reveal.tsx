import type { ReactNode } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/utils/cn';

export interface RevealProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delayMs?: number;
}

/**
 * Editorial scroll-triggered reveal wrapper honoring MotionProvider & reduced-motion.
 */
export function Reveal({ children, className, delayMs = 0 }: RevealProps) {
  const { ref, revealed } = useScrollReveal();

  return (
    <div
      ref={ref}
      data-revealed={revealed ? 'true' : 'false'}
      style={delayMs > 0 ? { transitionDelay: `${String(delayMs)}ms` } : undefined}
      className={cn('reveal-item', className)}
    >
      {children}
    </div>
  );
}
