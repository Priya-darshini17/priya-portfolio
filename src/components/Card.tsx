import type { ElementType, ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type CardVariant = 'surface' | 'elevated';

export interface CardProps {
  readonly as?: ElementType;
  readonly variant?: CardVariant;
  readonly interactive?: boolean;
  readonly padding?: 'none' | 'sm' | 'md' | 'lg';
  readonly children: ReactNode;
  readonly className?: string;
}

const PADDING_CLASSES: Record<NonNullable<CardProps['padding']>, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

/**
 * Tonal surface card with 1px hairline border (DD-006).
 */
export function Card({
  as: Component = 'div',
  variant = 'surface',
  interactive = false,
  padding = 'md',
  children,
  className,
}: CardProps) {
  return (
    <Component
      className={cn(
        'rounded-[var(--radius-lg)] border border-[var(--color-border)] transition-colors duration-[var(--duration-base)] ease-[var(--ease-standard)]',
        variant === 'surface'
          ? 'bg-[var(--color-surface)]'
          : 'bg-[var(--color-surface-elevated)] shadow-[var(--shadow-subtle)]',
        interactive &&
          'hover:border-[var(--color-border-accent)] hover:shadow-[var(--shadow-elevated)]',
        PADDING_CLASSES[padding],
        className,
      )}
    >
      {children}
    </Component>
  );
}
