import { cn } from '@/utils/cn';

export interface DividerProps {
  readonly orientation?: 'horizontal' | 'vertical';
  readonly className?: string;
}

/**
 * Crisp 1px editorial hairline divider (DD-006).
 */
export function Divider({ orientation = 'horizontal', className }: DividerProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn(
        'shrink-0 bg-[var(--color-border)]',
        orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
        className,
      )}
    />
  );
}
