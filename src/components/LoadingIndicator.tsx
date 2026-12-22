import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';
import { VisuallyHidden } from './VisuallyHidden';

export type LoadingSize = 'sm' | 'md' | 'lg';

export interface LoadingIndicatorProps {
  readonly size?: LoadingSize;
  readonly label?: string;
  readonly showLabel?: boolean;
  readonly className?: string;
}

const ICON_SIZE: Record<LoadingSize, number> = {
  sm: 16,
  md: 20,
  lg: 28,
};

export function LoadingIndicator({
  size = 'md',
  label = 'Loading',
  showLabel = false,
  className,
}: LoadingIndicatorProps) {
  return (
    <span
      role="status"
      aria-live="polite"
      className={cn('inline-flex items-center gap-2 text-[var(--color-accent-text)]', className)}
    >
      <Loader2
        size={ICON_SIZE[size]}
        strokeWidth={1.5}
        aria-hidden="true"
        className="animate-spin motion-reduce:animate-none"
      />
      {showLabel ? (
        <span className="type-body-sm text-[var(--color-text-secondary)]">{label}</span>
      ) : (
        <VisuallyHidden>{label}</VisuallyHidden>
      )}
    </span>
  );
}
