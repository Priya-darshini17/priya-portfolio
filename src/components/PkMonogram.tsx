import { cn } from '@/utils/cn';

export type MonogramSize = 'xs' | 'sm' | 'md' | 'lg';

export interface PkMonogramProps {
  readonly size?: MonogramSize;
  readonly decorative?: boolean;
  readonly label?: string;
  readonly className?: string;
}

const SIZE_MAP: Record<MonogramSize, number> = {
  xs: 24,
  sm: 34,
  md: 44,
  lg: 64,
};

/**
 * Sculpted Architectural PK Editorial Monogram (PORT-030).
 * Sharp hairline seal framing bespoke geometric P & vermilion K forms.
 */
export function PkMonogram({
  size = 'md',
  decorative = false,
  label = 'Priyadarshini K. Monogram',
  className,
}: PkMonogramProps) {
  const px = SIZE_MAP[size];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={px}
      height={px}
      viewBox="0 0 36 36"
      fill="none"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? 'true' : undefined}
      className={cn('inline-block shrink-0', className)}
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="2"
        fill="var(--color-surface)"
        stroke="var(--color-border-strong)"
        strokeWidth="1"
      />
      <rect
        x="3.5"
        y="3.5"
        width="29"
        height="29"
        rx="1"
        stroke="var(--color-border-accent)"
        strokeWidth="0.65"
        strokeOpacity="0.6"
      />
      <path
        d="M9.5 25V11H14.8C17.35 11 18.95 12.4 18.95 14.8C18.95 17.2 17.35 18.65 14.8 18.65H11.85V25H9.5ZM11.85 16.65H14.55C15.9 16.65 16.65 15.95 16.65 14.8C16.65 13.65 15.9 13 14.55 13H11.85V16.65Z"
        fill="var(--color-text-primary)"
      />
      <path
        d="M20.2 25V11H22.5V17.45L27.2 11H29.9L24.85 17.75L30.2 25H27.4L23.15 19.15L22.5 20V25H20.2Z"
        fill="var(--color-accent-text)"
      />
    </svg>
  );
}
