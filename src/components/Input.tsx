import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export type FieldValidationState = 'default' | 'error' | 'success';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  readonly validationState?: FieldValidationState;
}

const STATE_CLASSES: Record<FieldValidationState, string> = {
  default: 'border-[var(--color-border-strong)] focus:border-[var(--color-accent-primary)]',
  error: 'border-[var(--color-error)]',
  success: 'border-[var(--color-success)]',
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { validationState = 'default', className, ...rest },
  ref,
) {
  return (
    <input
      ref={ref}
      aria-invalid={validationState === 'error' || undefined}
      className={cn(
        'type-body min-h-[44px] w-full rounded-[var(--radius-md)] border bg-[var(--color-surface)] px-3.5 py-2.5 text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] transition-colors duration-[var(--duration-fast)]',
        'disabled:cursor-not-allowed disabled:bg-[var(--color-disabled-bg)] disabled:text-[var(--color-disabled-text)]',
        STATE_CLASSES[validationState],
        className,
      )}
      {...rest}
    />
  );
});
