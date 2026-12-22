import { cn } from '@/utils/cn';

export interface HeroRibbonVisualProps {
  readonly caption?: string;
  readonly className?: string;
}

/**
 * Approved static editorial SVG flowing ribbon fallback for PORT-004 (DD-008).
 * Preserves the exact aspect ratio and layout container for PORT-007 lazy-loaded
 * procedural WebGL 3D ribbon enhancement — zero Three.js dependency in PORT-004.
 */
export function HeroRibbonVisual({ caption, className }: HeroRibbonVisualProps) {
  return (
    <div
      className={cn(
        'relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-subtle)] lg:aspect-[5/6]',
        className,
      )}
      data-testid="hero-ribbon-container"
    >
      {/* Subtle editorial architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Static sculptural SVG ribbon (aria-hidden decorative centerpiece) */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 420 480"
        fill="none"
        aria-hidden="true"
        className="relative z-10 h-full w-full max-w-[380px]"
      >
        <defs>
          <linearGradient
            id="pk-ribbon-primary"
            x1="40"
            y1="60"
            x2="380"
            y2="420"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="var(--color-accent-primary)" stopOpacity="0.92" />
            <stop offset="50%" stopColor="var(--color-accent-text)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--color-accent-primary)" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient
            id="pk-ribbon-edge"
            x1="60"
            y1="40"
            x2="360"
            y2="440"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="var(--color-accent-text)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--color-text-primary)" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* Sweeping primary editorial ribbon */}
        <path
          d="M52 384C92 278 164 252 214 216C268 177 328 148 358 76C374 148 338 228 266 276C198 321 124 344 76 418C62 406 54 396 52 384Z"
          fill="url(#pk-ribbon-primary)"
        />
        {/* Secondary counter-flowing ribbon fold */}
        <path
          d="M84 114C154 140 202 196 248 258C294 320 330 356 372 372C312 394 244 366 190 302C136 238 106 178 84 114Z"
          fill="var(--color-surface-elevated)"
          stroke="url(#pk-ribbon-edge)"
          strokeWidth="1.5"
        />
        {/* Precision specular hairline */}
        <path
          d="M56 376C106 270 176 244 226 206C276 168 326 138 354 80"
          stroke="var(--color-accent-text)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="354" cy="80" r="4" fill="var(--color-accent-text)" />
        <circle cx="56" cy="376" r="3.5" fill="var(--color-accent-primary)" />
      </svg>

      {caption && <span className="sr-only">{caption}</span>}
    </div>
  );
}
