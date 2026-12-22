import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface FormFieldProps {
  readonly id: string;
  readonly label: string;
  readonly required?: boolean;
  readonly helperText?: string;
  readonly errorText?: string;
  readonly children: ReactNode;
  readonly className?: string;
}

/**
 * Accessible form field wrapper linking label, helper text, and error alert cleanly.
 */
export function FormField({
  id,
  label,
  required = false,
  helperText,
  errorText,
  children,
  className,
}: FormFieldProps) {
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="type-body-sm font-medium text-[var(--color-text-primary)]">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-[var(--color-accent-text)]">
            *
          </span>
        )}
      </label>
      {children}
      {errorText ? (
        <p id={errorId} role="alert" className="type-caption text-[var(--color-error)]">
          {errorText}
        </p>
      ) : (
        helperText && (
          <p id={helperId} className="type-caption text-[var(--color-text-muted)]">
            {helperText}
          </p>
        )
      )}
    </div>
  );
}
