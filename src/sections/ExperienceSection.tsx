import { Briefcase } from 'lucide-react';
import { Badge, Card, Container, Divider, SectionHeading } from '@/components';
import { useLocale } from '@/features/locale/LocaleProvider';
import { getDictionary } from '@/locales';

export interface ExperienceEntry {
  readonly id: string;
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  readonly summary: string;
}

export interface ExperienceSectionProps {
  /**
   * Only owner-confirmed and individually approved experience entries may be passed here.
   * Defaults to empty array while PEND-014 is pending owner confirmation.
   */
  readonly entries?: readonly ExperienceEntry[];
}

export function ExperienceSection({ entries = [] }: ExperienceSectionProps) {
  const { locale } = useLocale();
  const dict = getDictionary(locale);

  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="experience-heading"
          index={dict.experience.index}
          eyebrow={dict.experience.eyebrow}
          title={dict.experience.title}
          subtitle={dict.experience.subtitle}
        />

        <Divider className="my-8" />

        {entries.length === 0 ? (
          <Card
            variant="surface"
            padding="lg"
            className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-accent)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]"
              >
                <Briefcase size={20} strokeWidth={1.5} />
              </span>
              <div className="space-y-1.5">
                <h3 className="type-h4 text-[var(--color-text-primary)]">
                  {dict.experience.emptyTitle}
                </h3>
                <p className="type-body-sm prose-measure text-[var(--color-text-secondary)]">
                  {dict.experience.emptyDescription}
                </p>
              </div>
            </div>
            <Badge tone="emerald" className="shrink-0">
              {dict.experience.emptyBadge}
            </Badge>
          </Card>
        ) : (
          <ol className="relative space-y-6 border-l border-[var(--color-border)] pl-6">
            {entries.map((entry) => (
              <li key={entry.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[29px] h-2.5 w-2.5 rounded-full border-2 border-[var(--color-canvas)] bg-[var(--color-accent-primary)]"
                />
                <Card variant="surface" padding="md">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="type-h4 text-[var(--color-text-primary)]">{entry.role}</h3>
                    <time className="type-caption font-medium text-[var(--color-accent-text)]">
                      {entry.period}
                    </time>
                  </div>
                  <p className="type-body-sm mt-1 font-medium text-[var(--color-text-secondary)]">
                    {entry.organization}
                  </p>
                  <p className="type-body-sm prose-measure mt-3 text-[var(--color-text-secondary)]">
                    {entry.summary}
                  </p>
                </Card>
              </li>
            ))}
          </ol>
        )}
      </Container>
    </section>
  );
}
