import { Briefcase, Compass, GraduationCap, MapPin } from 'lucide-react';
import { Card, Container, Divider, PkMonogram, SectionHeading } from '@/components';
import { useLocale } from '@/features/locale/LocaleProvider';
import { getDictionary } from '@/locales';

/**
 * Editorial About Me Section (D-029, D-062, D-064).
 * Strictly uses owner-confirmed factual information only; displays branded PK
 * visual fallback until owner-approved profile photograph (PEND-003) is supplied.
 */
export function AboutSection() {
  const { locale } = useLocale();
  const dict = getDictionary(locale);

  const facts = [
    { icon: MapPin, label: dict.about.facts.locationLabel, value: dict.about.facts.locationValue },
    { icon: Compass, label: dict.about.facts.focusLabel, value: dict.about.facts.focusValue },
    {
      icon: Briefcase,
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
    <section id="about" aria-labelledby="about-heading" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="about-heading"
          index={dict.about.index}
          eyebrow={dict.about.eyebrow}
          title={dict.about.title}
        />

        <Divider className="my-8" />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Branded visual fallback frame (no stock photo; awaits PEND-003) */}
          <div className="lg:col-span-4">
            <Card
              variant="surface"
              padding="lg"
              className="flex aspect-[4/5] flex-col items-center justify-center gap-4 text-center"
            >
              <PkMonogram size="lg" decorative />
              <div className="space-y-1.5">
                <p className="type-body-sm font-semibold text-[var(--color-text-primary)]">
                  {dict.about.portraitFallbackTitle}
                </p>
                <p className="type-caption max-w-[24ch] text-[var(--color-text-muted)]">
                  {dict.about.portraitFallbackNote}
                </p>
              </div>
            </Card>
          </div>

          {/* Confirmed factual narrative & quick facts */}
          <div className="flex flex-col gap-8 lg:col-span-8">
            <div className="space-y-4">
              <p className="type-body-lg prose-measure text-[var(--color-text-primary)]">
                {dict.about.lead}
              </p>
              <p className="type-body prose-measure text-[var(--color-text-secondary)]">
                {dict.about.focusSummary}
              </p>
            </div>

            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {facts.map(({ icon: Icon, label, value }) => (
                <Card key={label} variant="surface" padding="sm">
                  <dt className="type-caption flex items-center gap-2 font-medium text-[var(--color-accent-text)]">
                    <Icon size={14} strokeWidth={1.5} aria-hidden="true" />
                    <span>{label}</span>
                  </dt>
                  <dd className="type-body-sm mt-1.5 font-medium text-[var(--color-text-primary)]">
                    {value}
                  </dd>
                </Card>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
