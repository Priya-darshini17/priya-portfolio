import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type BadgeTone = 'neutral' | 'emerald' | 'success' | 'warning' | 'error';

export interface BadgeProps {
  readonly tone?: BadgeTone;
  readonly children: ReactNode;
  readonly className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral:
    'bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)] border-[var(--color-border)]',
  emerald:
    'bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)] border-[var(--color-border-accent)]',
  success:
    'bg-[var(--color-success-bg)] text-[var(--color-success)] border-[var(--color-border-accent)]',
  warning: 'bg-[var(--color-warning-bg)] text-[var(--color-warning)] border-transparent',
  error: 'bg-[var(--color-error-bg)] text-[var(--color-error)] border-transparent',
};

export function Badge({ tone = 'neutral', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'type-caption inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-[var(--radius-xs)] border px-2.5 py-1 text-left font-medium whitespace-normal',
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
