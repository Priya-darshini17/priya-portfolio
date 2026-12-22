import { ArrowUpRight } from 'lucide-react';
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  readonly external?: boolean;
  readonly showExternalIcon?: boolean;
  readonly children: ReactNode;
}

/**
 * Accessible inline text link enforcing rel="noopener noreferrer" on all external links (D-098).
 */
export function TextLink({
  external = false,
  showExternalIcon = false,
  target,
  rel,
  className,
  children,
  ...rest
}: TextLinkProps) {
  const isExternal = external || target === '_blank';
  const safeTarget = isExternal ? '_blank' : target;
  const safeRel = isExternal ? 'noopener noreferrer' : rel;

  return (
    <a
      target={safeTarget}
      rel={safeRel}
      className={cn(
        'inline-flex items-center gap-1 font-medium text-[var(--color-accent-text)] underline-offset-4 transition-colors duration-[var(--duration-fast)] hover:underline',
        className,
      )}
      {...rest}
    >
      <span>{children}</span>
      {isExternal && showExternalIcon && (
        <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
      )}
    </a>
  );
}
