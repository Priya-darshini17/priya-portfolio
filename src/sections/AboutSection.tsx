import { Compass, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { Container, Reveal, SectionHeading } from '@/components';
import { SITE_IDENTITY } from '@/constants/site';
import { useLocale } from '@/features/locale/LocaleProvider';
import { getDictionary } from '@/locales';

/**
 * Layered Liquid-Glass Editorial About Story (PORT-030).
 * Pairs a large expressive pull-quote with a 3D-perspective layered glass
 * portrait panel (displaying the owner-approved photograph) and floating
 * verified identity strips — zero generic rectangular card grid.
 */
export function AboutSection() {
  const { locale } = useLocale();
  const dict = getDictionary(locale);

  const facts = [
    { icon: MapPin, label: dict.about.facts.locationLabel, value: dict.about.facts.locationValue },
    { icon: Compass, label: dict.about.facts.focusLabel, value: dict.about.facts.focusValue },
    {
      icon: Sparkles,
      label: dict.about.facts.availabilityLabel,
      value: dict.about.facts.availabilityValue,
    },
    {
      icon: GraduationCap,
      label: dict.about.facts.studyLabel,
      value: dict.about.facts.studyValue,
    },
  ] as const;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-band)]/20 py-24 sm:py-32"
    >
      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-4">
            <SectionHeading
              id="about-heading"
              index={dict.about.index}
              eyebrow={dict.about.eyebrow}
              title={dict.about.title}
            />
          </Reveal>
          <Reveal delayMs={80} className="lg:col-span-8">
            <p className="font-[var(--font-display)] text-2xl leading-[1.24] font-medium text-[var(--color-text-primary)] sm:text-3xl lg:text-[2.15rem]">
              {dict.about.lead}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Layered 3D-Tilt Liquid-Glass Identity Panel */}
          <Reveal className="perspective-stage group min-w-0 lg:col-span-5">
            <figure className="tilt-card liquid-glass relative mx-auto max-w-[400px] overflow-hidden rounded-[var(--radius-xl)] p-3.5 lg:mx-0 lg:max-w-none">
              <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]">
                <img
                  src={SITE_IDENTITY.portraitHref}
                  alt={dict.brand.name}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-[50%_26%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {/* Subtle bottom glass vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050A08]/80 via-[#050A08]/30 to-transparent"
                />
                <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between rounded-[var(--radius-md)] border border-[rgba(140,255,217,0.22)] bg-[#050A08]/75 px-3.5 py-2 backdrop-blur-md">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#F3F7F4] uppercase">
                    PUDUCHERRY · INDIA
                  </span>
                  <span className="font-mono text-[10px] font-bold text-[#8CFFD9]">PK</span>
                </div>
              </div>
            </figure>
          </Reveal>

          {/* Right: Editorial Story + Layered Fact Modules */}
          <Reveal delayMs={100} className="min-w-0 space-y-10 lg:col-span-7">
            <p className="type-body-lg prose-measure text-[var(--color-text-secondary)]">
              {dict.about.focusSummary}
            </p>

            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {facts.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="liquid-glass group rounded-[var(--radius-lg)] p-5 transition-all duration-[var(--duration-base)] hover:-translate-y-1 hover:border-[var(--color-border-accent)]"
                >
                  <dt className="flex items-center gap-2.5 font-mono text-[11px] tracking-wider text-[var(--color-accent-text)] uppercase">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]"
                    >
                      <Icon size={14} strokeWidth={1.7} />
                    </span>
                    <span>{label}</span>
                  </dt>
                  <dd className="type-body mt-3 font-medium text-[var(--color-text-primary)]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
