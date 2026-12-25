import { cn } from '@/utils/cn';

export interface HeroRibbonVisualProps {
  readonly caption?: string;
  readonly className?: string;
}

/**
 * Bespoke Sculptural Emerald-Glass Ribbon & Faceted Crystal SVG Fallback (PORT-030).
 * Mirrors the live Three.js liquid-glass sculpture for mobile, reduced-motion,
 * saveData, or WebGL-fallback states.
 */
export function HeroRibbonVisual({ caption, className }: HeroRibbonVisualProps) {
  return (
    <div
      className={cn(
        'relative flex min-h-[220px] w-full items-center justify-center overflow-hidden py-2 sm:min-h-[300px] lg:min-h-[540px]',
        className,
      )}
      data-testid="hero-ribbon-container"
    >
      {/* Ambient emerald studio bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 52% 48%, var(--color-studio-glow) 0%, transparent 66%)',
        }}
      />

      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 460 440"
        fill="none"
        aria-hidden="true"
        className="relative z-10 h-full w-full max-w-[440px]"
      >
        <defs>
          <linearGradient id="pk-emerald-glass" x1="60" y1="60" x2="400" y2="380">
            <stop offset="0%" stopColor="var(--color-mint-highlight)" stopOpacity="0.88" />
            <stop offset="50%" stopColor="var(--color-accent-primary)" stopOpacity="0.48" />
            <stop offset="100%" stopColor="var(--color-accent-primary)" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="pk-crystal-core" x1="230" y1="120" x2="230" y2="320">
            <stop offset="0%" stopColor="var(--color-mint-highlight)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--color-surface)" stopOpacity="0.92" />
          </linearGradient>
        </defs>

        {/* Precision orbital halo */}
        <ellipse
          cx="230"
          cy="220"
          rx="184"
          ry="74"
          transform="rotate(-20 230 220)"
          stroke="var(--color-accent-primary)"
          strokeOpacity="0.55"
          strokeWidth="1.25"
        />

        {/* Interlocking faceted crystal prism core */}
        <polygon
          points="230,118 286,220 230,322 174,220"
          fill="url(#pk-crystal-core)"
          stroke="var(--color-mint-highlight)"
          strokeOpacity="0.72"
          strokeWidth="1.25"
        />
        <line
          x1="230"
          y1="118"
          x2="230"
          y2="322"
          stroke="var(--color-mint-highlight)"
          strokeOpacity="0.38"
          strokeWidth="1"
        />
        <line
          x1="174"
          y1="220"
          x2="286"
          y2="220"
          stroke="var(--color-mint-highlight)"
          strokeOpacity="0.38"
          strokeWidth="1"
        />

        {/* Sculptural twisted emerald-glass ribbon */}
        <path
          d="M64 294 C 118 158, 198 124, 266 178 C 334 232, 376 196, 396 132 C 412 204, 366 286, 286 312 C 204 338, 126 306, 86 346 C 72 332, 66 314, 64 294 Z"
          fill="url(#pk-emerald-glass)"
        />
        <path
          d="M68 286 C 124 156, 202 128, 268 180 C 332 230, 372 198, 392 138"
          stroke="var(--color-mint-highlight)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="392" cy="138" r="4" fill="var(--color-mint-highlight)" />
        <circle cx="68" cy="286" r="3.5" fill="var(--color-accent-primary)" />
      </svg>

      {caption && <span className="sr-only">{caption}</span>}
    </div>
  );
}
