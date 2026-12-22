import { forwardRef } from 'react';
import type { TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import type { FieldValidationState } from './Input';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  readonly validationState?: FieldValidationState;
}

const STATE_CLASSES: Record<FieldValidationState, string> = {
  default: 'border-[var(--color-border-strong)] focus:border-[var(--color-accent-primary)]',
  error: 'border-[var(--color-error)]',
  success: 'border-[var(--color-success)]',
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { validationState = 'default', rows = 4, className, ...rest },
  ref,
) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={validationState === 'error' || undefined}
      className={cn(
        'type-body w-full resize-y rounded-[var(--radius-md)] border bg-[var(--color-surface)] px-3.5 py-2.5 text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] transition-colors duration-[var(--duration-fast)]',
        'disabled:cursor-not-allowed disabled:bg-[var(--color-disabled-bg)] disabled:text-[var(--color-disabled-text)]',
        STATE_CLASSES[validationState],
        className,
      )}
      {...rest}
    />
  );
});
