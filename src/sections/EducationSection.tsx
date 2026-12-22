import { Calendar, GraduationCap } from 'lucide-react';
import { Badge, Card, Container, Divider, SectionHeading } from '@/components';
import { useLocale } from '@/features/locale/LocaleProvider';
import { getDictionary } from '@/locales';

/**
 * Confirmed Education Card (D-056).
 * Strictly displays confirmed details: B.Tech – Artificial Intelligence and Data Science,
 * Sri Manakula Vinayagar Engineering College, Expected Graduation 2027, Currently Studying.
 */
export function EducationSection() {
  const { locale } = useLocale();
  const dict = getDictionary(locale);

  return (
    <section id="education" aria-labelledby="education-heading" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="education-heading"
          index={dict.education.index}
          eyebrow={dict.education.eyebrow}
          title={dict.education.title}
          subtitle={dict.education.subtitle}
        />

        <Divider className="my-8" />

        <Card variant="surface" interactive padding="lg">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-accent)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]"
              >
                <GraduationCap size={22} strokeWidth={1.5} />
              </span>
              <div className="space-y-1.5">
                <Badge tone="emerald">{dict.education.statusBadge}</Badge>
                <h3 className="type-h3 pt-1 text-[var(--color-text-primary)]">
                  {dict.education.degree}
                </h3>
                <p className="type-body text-[var(--color-text-secondary)]">
                  {dict.education.institution}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-4 py-2.5 sm:shrink-0">
              <Calendar
                size={16}
                strokeWidth={1.5}
                aria-hidden="true"
                className="text-[var(--color-accent-text)]"
              />
              <div className="flex flex-col">
                <span className="type-caption text-[var(--color-text-muted)]">
                  {dict.education.graduationLabel}
                </span>
                <span className="type-body-sm font-semibold text-[var(--color-text-primary)]">
                  {dict.education.graduationYear}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}
