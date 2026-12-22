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
  sm: 32,
  md: 40,
  lg: 56,
};

/**
 * Minimal geometric-editorial PK brand monogram (D-008, DD-007).
 * Adapts automatically to Dark (Obsidian Atelier) and Light (Alabaster Editorial) tokens.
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
      viewBox="0 0 32 32"
      fill="none"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? 'true' : undefined}
      className={cn('inline-block shrink-0', className)}
    >
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="7"
        fill="var(--color-surface)"
        stroke="var(--color-border-accent)"
        strokeWidth="1"
      />
      <path
        d="M8.5 23V9H13.6C16.05 9 17.6 10.35 17.6 12.65C17.6 14.95 16.05 16.35 13.6 16.35H10.75V23H8.5ZM10.75 14.4H13.35C14.65 14.4 15.35 13.75 15.35 12.65C15.35 11.55 14.65 10.95 13.35 10.95H10.75V14.4Z"
        fill="var(--color-text-primary)"
      />
      <path
        d="M19 23V9H21.25V15.35L25.85 9H28.45L23.55 15.65L28.75 23H26.05L21.9 17.05L21.25 17.9V23H19Z"
        fill="var(--color-accent-text)"
      />
    </svg>
  );
}
