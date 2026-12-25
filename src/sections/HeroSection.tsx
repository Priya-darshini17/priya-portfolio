import { ArrowDown, ArrowUpRight, FileText, Mail, Sparkles } from 'lucide-react';
import { Button, Container, Magnetic } from '@/components';
import { HeroRobotStage } from '@/features/robot3d/HeroRobotStage';
import { useLocale } from '@/features/locale/LocaleProvider';
import { getDictionary } from '@/locales';

export interface HeroSectionProps {
  readonly projectsAvailable?: boolean;
  readonly contactAvailable?: boolean;
  readonly resumeHref?: string | null;
  readonly connectFocusSignal?: number;
  readonly onContactClick?: () => void;
}

/**
 * Immersive 3D Liquid-Glass Hero Introduction (PORT-030 Final Polish).
 * Pairs monumental Space Grotesk + Playfair Display typography with the
 * Interactive 3D Robot Contact Concierge.
 */
export function HeroSection({
  projectsAvailable = false,
  contactAvailable = false,
  resumeHref = null,
  connectFocusSignal = 0,
  onContactClick,
}: HeroSectionProps) {
  const { locale } = useLocale();
  const dict = getDictionary(locale);

  const handleContactAction = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onContactClick) {
      event.preventDefault();
      onContactClick();
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex flex-col overflow-hidden pt-8 pb-12 sm:pt-10 sm:pb-16 lg:min-h-[calc(100vh-4.5rem)] lg:justify-between lg:pt-12 lg:pb-10"
    >
      <Container className="relative z-10 my-auto">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Statement (7 cols) */}
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            {/* Floating Liquid-Glass Identity Pill */}
            <div className="liquid-glass inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 rounded-[var(--radius-lg)] px-3.5 py-1.5 sm:rounded-[var(--radius-pill)] sm:px-4 sm:py-2">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-wider text-[var(--color-accent-text)] uppercase sm:text-[11px]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[var(--color-accent-primary)] shadow-[0_0_10px_var(--color-accent-primary)]"
                />
                <span>{dict.hero.availabilityBadge}</span>
              </span>
              <span
                aria-hidden="true"
                className="hidden h-3 w-[1px] bg-[var(--color-border-strong)] sm:inline-block"
              />
              <span className="font-mono text-[10px] text-[var(--color-text-muted)] sm:text-[11px]">
                {dict.brand.location}
              </span>
            </div>

            <div className="space-y-4">
              <h1 id="hero-heading" className="type-hero text-[var(--color-text-primary)]">
                {dict.brand.name}
              </h1>
              <p className="font-[var(--font-editorial)] text-2xl italic text-[var(--color-accent-text)] sm:text-3xl lg:text-[2.1rem] lg:leading-snug">
                {dict.brand.positioning}
              </p>
              <p className="type-body-lg prose-measure text-[var(--color-text-secondary)]">
                {dict.brand.tagline}
              </p>
            </div>

            {/* Primary Magnetic CTAs */}
            <div className="flex w-full flex-col items-stretch gap-3.5 pt-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              {projectsAvailable ? (
                <Magnetic className="w-full sm:w-auto">
                  <a
                    href="#projects"
                    className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-[var(--radius-pill)] bg-[var(--color-accent-primary)] px-7 py-3.5 text-sm font-semibold tracking-wide text-[var(--color-accent-foreground)] shadow-[var(--shadow-elevated)] transition-all duration-[var(--duration-fast)] hover:bg-[var(--color-accent-hover)] sm:w-auto"
                  >
                    <span>{dict.hero.primaryCtaWork}</span>
                    <ArrowUpRight
                      size={17}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </Magnetic>
              ) : (
                <Button
                  variant="primary"
                  size="lg"
                  disabled
                  title={dict.hero.upcomingSectionNote}
                  rightIcon={<ArrowUpRight size={17} strokeWidth={1.5} />}
                  className="w-full sm:w-auto"
                >
                  {dict.hero.primaryCtaWork}
                </Button>
              )}

              {contactAvailable ? (
                <Magnetic className="w-full sm:w-auto">
                  <a
                    href="#robot-concierge"
                    onClick={handleContactAction}
                    className="liquid-glass inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] px-7 py-3.5 text-sm font-medium text-[var(--color-text-primary)] transition-all duration-[var(--duration-fast)] hover:border-[var(--color-border-accent)] hover:text-[var(--color-accent-text)] sm:w-auto"
                  >
                    <span>{dict.hero.primaryCtaCollaborate}</span>
                  </a>
                </Magnetic>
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
          </div>

          {/* Right Interactive 3D Robot Focal Point & Contact Concierge (5 cols) */}
          <div className="relative lg:col-span-5">
            <HeroRobotStage
              caption={dict.hero.ribbonCaption}
              connectFocusSignal={connectFocusSignal}
            />
          </div>
        </div>
      </Container>

      {/* Bottom Floating Studio Utility Rail */}
      <Container className="relative z-10 mt-10 lg:mt-12">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-[var(--color-border)] pt-5">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {resumeHref ? (
              <a
                href={resumeHref}
                download
                className="editorial-underline inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-accent-text)]"
              >
                <FileText size={15} strokeWidth={1.6} aria-hidden="true" />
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
                <FileText size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>{dict.hero.secondaryCtaResume}</span>
              </button>
            )}

            <a
              href="#skills"
              className="editorial-underline inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent-text)]"
            >
              <Sparkles size={15} strokeWidth={1.6} aria-hidden="true" />
              <span>{dict.hero.secondaryCtaSkills}</span>
            </a>

            {contactAvailable ? (
              <a
                href="#robot-concierge"
                onClick={handleContactAction}
                className="editorial-underline inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent-text)]"
              >
                <Mail size={15} strokeWidth={1.6} aria-hidden="true" />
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
                <Mail size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>{dict.hero.secondaryCtaContact}</span>
              </button>
            )}
          </div>

          <a
            href="#about"
            aria-label={dict.about.title}
            className="hidden items-center gap-2 font-mono text-[11px] tracking-[var(--tracking-eyebrow)] text-[var(--color-text-muted)] uppercase transition-colors hover:text-[var(--color-accent-text)] md:inline-flex"
          >
            <span>SCROLL</span>
            <ArrowDown size={13} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
