import type { ElementType, ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface ContainerProps {
  readonly as?: ElementType;
  readonly children: ReactNode;
  readonly className?: string;
}

/**
 * Approved 1280px max-width responsive layout container with content-driven gutters (DD-005).
 */
export function Container({ as: Component = 'div', children, className }: ContainerProps) {
  return (
    <Component
      className={cn(
        'mx-auto w-full max-w-[var(--container-max)] px-4 sm:px-8 lg:px-10 xl:px-12',
        className,
      )}
    >
      {children}
    </Component>
  );
}
