import { ChevronDown } from 'lucide-react';
import { forwardRef } from 'react';
import type { SelectHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import type { FieldValidationState } from './Input';

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  readonly validationState?: FieldValidationState;
}

const STATE_CLASSES: Record<FieldValidationState, string> = {
  default: 'border-[var(--color-border-strong)] focus:border-[var(--color-accent-primary)]',
  error: 'border-[var(--color-error)]',
  success: 'border-[var(--color-success)]',
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { validationState = 'default', className, children, ...rest },
  ref,
) {
  return (
    <div className="relative w-full">
      <select
        ref={ref}
        aria-invalid={validationState === 'error' || undefined}
        className={cn(
          'type-body min-h-[44px] w-full appearance-none rounded-[var(--radius-md)] border bg-[var(--color-surface)] py-2.5 pr-10 pl-3.5 text-[var(--color-text-primary)] transition-colors duration-[var(--duration-fast)]',
          'disabled:cursor-not-allowed disabled:bg-[var(--color-disabled-bg)] disabled:text-[var(--color-disabled-text)]',
          STATE_CLASSES[validationState],
          className,
        )}
        {...rest}
      >
        {children}
      </select>
      <ChevronDown
        size={16}
        strokeWidth={1.5}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[var(--color-text-secondary)]"
      />
    </div>
  );
});
