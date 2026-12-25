import { Activity, BarChart3, Navigation, ShieldCheck, ShoppingBag, Sparkles } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface ProjectVisualMockupProps {
  readonly projectId: string;
  readonly className?: string;
}

/**
 * Conceptual Liquid-Glass 3D-Perspective Project Mockups (PORT-030).
 * Clearly illustrative conceptual interface frames grounded strictly in verified
 * project descriptions — zero fabricated client metrics or fake screenshots.
 */
export function ProjectVisualMockup({ projectId, className }: ProjectVisualMockupProps) {
  if (projectId === 'medicloud') {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'perspective-stage relative flex min-h-[290px] w-full items-center justify-center overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-canvas)] p-4 sm:aspect-[16/10] sm:p-8',
          className,
        )}
      >
        <div
          className="pointer-events-none absolute -top-14 -right-14 h-64 w-64 rounded-full opacity-60 blur-3xl"
          style={{ background: 'var(--color-studio-glow)' }}
        />

        {/* Layered Liquid-Glass Browser Frame — Medicloud Dual-Role Portal */}
        <div className="tilt-card liquid-glass-strong relative z-10 w-full max-w-[460px] overflow-hidden rounded-[var(--radius-lg)]">
          <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)]/80 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-accent-primary)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-border-strong)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-border-strong)]" />
            </div>
            <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-text-muted)]">
              MEDICLOUD · CONCEPT UI
            </span>
            <ShieldCheck size={13} className="text-[var(--color-accent-text)]" />
          </div>

          <div className="grid grid-cols-12 gap-3 p-4">
            <div className="col-span-4 space-y-2 border-r border-[var(--color-border)] pr-3">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[var(--color-accent-text)]">
                <Activity size={12} />
                <span>ROLES</span>
              </div>
              <div className="rounded-[var(--radius-sm)] border border-[var(--color-border-accent)] bg-[var(--color-accent-subtle)] px-2.5 py-1.5 text-[10px] font-semibold text-[var(--color-accent-text)]">
                Doctor View
              </div>
              <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] px-2.5 py-1.5 text-[10px] text-[var(--color-text-secondary)]">
                Patient View
              </div>
              <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] px-2.5 py-1.5 text-[10px] text-[var(--color-text-muted)]">
                Health Records
              </div>
            </div>

            <div className="col-span-8 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-1 border-b border-[var(--color-border)] pb-2">
                <span className="font-[var(--font-display)] text-xs font-semibold text-[var(--color-text-primary)]">
                  Appointments &amp; Records
                </span>
                <span className="rounded-full bg-[var(--color-accent-subtle)] px-2 py-0.5 font-mono text-[9px] text-[var(--color-accent-text)]">
                  Flask · MongoDB
                </span>
              </div>
              <div className="space-y-1.5">
                {[
                  'Consultation Slot · Role Verified',
                  'Digital Prescription · Synced',
                  'Follow-up Schedule · Active',
                ].map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)]/55 px-2.5 py-1.5"
                  >
                    <span className="text-[10px] text-[var(--color-text-secondary)]">{row}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-primary)]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'g-wave-traffic-optimizer') {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'perspective-stage relative flex min-h-[290px] w-full items-center justify-center overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-canvas)] p-4 sm:aspect-[16/10] sm:p-8',
          className,
        )}
      >
        <div
          className="pointer-events-none absolute -bottom-12 left-1/4 h-56 w-56 rounded-full opacity-60 blur-3xl"
          style={{ background: 'var(--color-studio-glow)' }}
        />

        {/* Dual-Plane Floating Mobile Corridor Composition */}
        <div className="tilt-card relative z-10 flex items-center gap-5">
          <div className="liquid-glass-strong w-[215px] overflow-hidden rounded-[26px]">
            <div className="flex items-center justify-between border-b border-[var(--color-border)] px-4 py-2.5">
              <span className="font-mono text-[9px] font-bold tracking-[0.14em] text-[var(--color-accent-text)]">
                G-WAVE
              </span>
              <span className="h-1 w-8 rounded-full bg-[var(--color-border-strong)]" />
              <Navigation size={11} className="text-[var(--color-accent-text)]" />
            </div>

            <div className="space-y-3 p-3.5">
              <div className="relative h-24 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]/75 p-2">
                <svg viewBox="0 0 180 80" className="h-full w-full" fill="none">
                  <path
                    d="M12 64 C 48 64, 52 24, 96 28 C 132 31, 140 16, 168 16"
                    stroke="var(--color-accent-primary)"
                    strokeWidth="2.75"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 64 C 54 60, 86 58, 168 48"
                    stroke="var(--color-border-strong)"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                  />
                  <circle cx="12" cy="64" r="3.5" fill="var(--color-text-primary)" />
                  <circle cx="96" cy="28" r="3.5" fill="var(--color-mint-highlight)" />
                  <circle cx="168" cy="16" r="4" fill="var(--color-accent-primary)" />
                </svg>
                <span className="absolute right-2 bottom-1.5 rounded bg-[var(--color-accent-subtle)] px-1.5 py-0.5 font-mono text-[8px] font-bold tracking-wider text-[var(--color-accent-text)]">
                  GREEN WAVE
                </span>
              </div>

              <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--color-border-accent)] bg-[var(--color-accent-subtle)] px-2.5 py-1.5">
                <span className="text-[9px] font-semibold text-[var(--color-accent-text)]">
                  Optimal Signal Sync
                </span>
                <span className="h-2 w-2 rounded-full bg-[var(--color-accent-primary)]" />
              </div>
            </div>
          </div>

          <div className="liquid-glass hidden w-[176px] space-y-2.5 rounded-[var(--radius-lg)] p-4 sm:block">
            <span className="font-mono text-[9px] tracking-[0.14em] text-[var(--color-accent-text)] uppercase">
              Mobile-First UI
            </span>
            <p className="font-[var(--font-display)] text-sm leading-snug font-semibold text-[var(--color-text-primary)]">
              Real-Time Corridor Routing
            </p>
            <div className="flex gap-1.5 pt-1">
              <span className="h-1 flex-1 rounded-full bg-[var(--color-accent-primary)]" />
              <span className="h-1 flex-1 rounded-full bg-[var(--color-mint-highlight)]" />
              <span className="h-1 flex-1 rounded-full bg-[var(--color-border)]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // E-Commerce Re-Engagement System — Liquid-Glass Serverless Pipeline Blueprint
  return (
    <div
      aria-hidden="true"
      className={cn(
        'perspective-stage relative flex w-full items-center justify-center overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-canvas)] p-5 sm:p-8',
        className,
      )}
    >
      <div
        className="pointer-events-none absolute -top-12 -left-12 h-56 w-56 rounded-full opacity-55 blur-3xl"
        style={{ background: 'var(--color-studio-glow)' }}
      />

      <div className="tilt-card liquid-glass-strong relative z-10 w-full space-y-5 rounded-[var(--radius-lg)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-[var(--color-accent-text)] uppercase">
            <ShoppingBag size={13} />
            <span>Cart Recovery Architecture · Concept</span>
          </div>
          <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-text-muted)]">
            AWS LAMBDA · AMAZON S3 · ML
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              step: '01',
              icon: ShoppingBag,
              label: 'Cart Abandonment Signal',
              sub: 'Frontend event capture',
            },
            {
              step: '02',
              icon: Sparkles,
              label: 'ML Discount Prediction',
              sub: 'Serverless AWS Lambda',
            },
            {
              step: '03',
              icon: BarChart3,
              label: 'Personalized Re-Engage',
              sub: 'Automated email trigger',
            },
          ].map(({ step, icon: Icon, label, sub }) => (
            <div
              key={label}
              className="flex flex-col justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]/70 p-4"
            >
              <div className="flex items-center justify-between">
                <Icon size={15} className="text-[var(--color-accent-text)]" />
                <span className="font-mono text-[10px] text-[var(--color-text-muted)]">{step}</span>
              </div>
              <div>
                <p className="font-[var(--font-display)] text-xs font-semibold text-[var(--color-text-primary)]">
                  {label}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-[var(--color-text-muted)]">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
