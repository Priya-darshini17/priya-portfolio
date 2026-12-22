import { ArrowDown, ArrowUpRight, FileText, Mail, Sparkles } from 'lucide-react';
import { Badge, Button, Container } from '@/components';
import { HeroRibbonStage } from '@/features/hero3d/HeroRibbonStage';
import { useLocale } from '@/features/locale/LocaleProvider';
import { getDictionary } from '@/locales';

export interface HeroSectionProps {
  readonly projectsAvailable?: boolean;
  readonly contactAvailable?: boolean;
  readonly resumeHref?: string | null;
}

/**
 * Approved Immersive Split Hero Section (D-023–D-027, DD-008, DD-009).
 * Uses the static editorial SVG ribbon fallback in PORT-004; procedural WebGL 3D
 * ribbon enhancement is scheduled for PORT-007.
 */
export function HeroSection({
  projectsAvailable = false,
  contactAvailable = false,
  resumeHref = null,
}: HeroSectionProps) {
  const { locale } = useLocale();
  const dict = getDictionary(locale);

  return (
    <section id="home" aria-labelledby="hero-heading" className="py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial intro & 5-CTA hierarchy (7/12 cols on desktop) */}
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <Badge tone="emerald">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--color-accent-primary)]"
              />
              <span>{dict.hero.availabilityBadge}</span>
            </Badge>

            <div className="space-y-3">
              <h1 id="hero-heading" className="type-display text-[var(--color-text-primary)]">
                {dict.brand.name}
              </h1>
              <p className="type-h3 text-[var(--color-accent-text)]">{dict.brand.positioning}</p>
              <p className="type-body-lg prose-measure text-[var(--color-text-secondary)]">
                {dict.brand.tagline}
              </p>
            </div>

            {/* Tier 1: Primary CTAs (D-026) */}
            <div className="flex w-full flex-col items-stretch gap-3 pt-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              {projectsAvailable ? (
                <a
                  href="#projects"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-accent-primary)] px-6 py-3 text-base font-medium text-[var(--color-accent-foreground)] transition-colors hover:bg-[var(--color-accent-hover)] sm:w-auto"
                >
                  <span>{dict.hero.primaryCtaWork}</span>
                  <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                </a>
              ) : (
                <Button
                  variant="primary"
                  size="lg"
                  disabled
                  title={dict.hero.upcomingSectionNote}
                  rightIcon={<ArrowUpRight size={18} strokeWidth={1.5} />}
                  className="w-full sm:w-auto"
                >
                  {dict.hero.primaryCtaWork}
                </Button>
              )}

              {contactAvailable ? (
                <a
                  href="#contact"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-6 py-3 text-base font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-border-accent)] hover:bg-[var(--color-surface-elevated)] sm:w-auto"
                >
                  <span>{dict.hero.primaryCtaCollaborate}</span>
                </a>
              ) : (
                <Button
                  variant="secondary"
                  size="lg"
                  disabled
                  title={dict.hero.upcomingSectionNote}
                  className="w-full sm:w-auto"
                >
                  {dict.hero.primaryCtaCollaborate}
                </Button>
              )}
            </div>

            {/* Tier 2: Secondary CTAs (D-027, DD-009) */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--color-border)] pt-5">
              {resumeHref ? (
                <a
                  href={resumeHref}
                  download
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] underline-offset-4 transition-colors hover:text-[var(--color-accent-text)] hover:underline"
                >
                  <FileText size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>{dict.hero.secondaryCtaResume}</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title={dict.hero.resumePendingNote}
                  aria-label={`${dict.hero.secondaryCtaResume} — ${dict.hero.resumePendingNote}`}
                  className="inline-flex min-h-[44px] cursor-not-allowed items-center gap-2 text-sm font-medium text-[var(--color-text-muted)] opacity-60"
                >
                  <FileText size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>{dict.hero.secondaryCtaResume}</span>
                </button>
              )}

              <a
                href="#skills"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--color-text-primary)] underline-offset-4 transition-colors hover:text-[var(--color-accent-text)] hover:underline"
              >
                <Sparkles size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>{dict.hero.secondaryCtaSkills}</span>
                <ArrowDown size={14} strokeWidth={1.5} aria-hidden="true" />
              </a>

              {contactAvailable ? (
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--color-text-primary)] underline-offset-4 transition-colors hover:text-[var(--color-accent-text)] hover:underline"
                >
                  <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>{dict.hero.secondaryCtaContact}</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title={dict.hero.upcomingSectionNote}
                  aria-label={`${dict.hero.secondaryCtaContact} — ${dict.hero.upcomingSectionNote}`}
                  className="inline-flex min-h-[44px] cursor-not-allowed items-center gap-2 text-sm font-medium text-[var(--color-text-muted)] opacity-60"
                >
                  <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>{dict.hero.secondaryCtaContact}</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Flowing Ribbon Visual Container (5/12 cols on desktop) */}
          <div className="lg:col-span-5">
            <HeroRibbonStage caption={dict.hero.ribbonCaption} />
          </div>
        </div>
      </Container>
    </section>
  );
}
