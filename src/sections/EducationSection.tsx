import { GraduationCap } from 'lucide-react';
import { Container, Reveal, SectionHeading } from '@/components';
import { useLocale } from '@/features/locale/LocaleProvider';
import { getDictionary } from '@/locales';

/**
 * Dimensional Academic Timeline — Education (PORT-030).
 * Pairs a featured translucent emerald-glass B.Tech monograph (CGPA: 7.30,
 * 2023 – 2027) with dimensional secondary schooling milestones (HSLC 62%, SSLC 58%).
 */
export function EducationSection() {
  const { locale } = useLocale();
  const dict = getDictionary(locale);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-[var(--color-border)] bg-[var(--color-band)]/20 py-24 sm:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="education-heading"
            index="05"
            eyebrow={dict.education.eyebrow}
            title={dict.education.title}
            subtitle={dict.education.subtitle}
          />
        </Reveal>

        <div className="mt-12 space-y-6">
          {/* Featured Liquid-Glass Undergraduate Degree Plate */}
          <Reveal delayMs={60}>
            <div className="liquid-glass-strong relative overflow-hidden rounded-[var(--radius-xl)] p-7 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full opacity-55 blur-3xl"
                style={{ background: 'var(--color-studio-glow)' }}
              />

              <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="space-y-3 lg:col-span-4">
                  <div className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-border-accent)] bg-[var(--color-accent-subtle)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--color-accent-text)]">
                    <GraduationCap size={14} strokeWidth={1.7} aria-hidden="true" />
                    <span>{dict.education.statusBadge}</span>
                  </div>
                  <p className="font-[var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
                    2023 – {dict.education.graduationYear}
                  </p>
                  <p className="font-mono text-xs text-[var(--color-text-muted)]">
                    {dict.education.graduationLabel}
                  </p>
                </div>

                <div className="space-y-2.5 border-t border-[var(--color-border)] pt-6 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <h3 className="type-h2 text-[var(--color-text-primary)]">
                    {dict.education.degree}
                  </h3>
                  <p className="type-body-lg text-[var(--color-text-secondary)]">
                    {dict.education.institution}
                  </p>
                </div>

                <div className="flex flex-col items-start lg:col-span-2 lg:items-end">
                  <span className="rounded-[var(--radius-md)] border border-[var(--color-border-accent)] bg-[var(--color-canvas)]/70 px-4 py-2 font-mono text-sm font-bold text-[var(--color-accent-text)]">
                    <span lang="en">CGPA: 7.30</span>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Secondary Academic Milestones */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal delayMs={100}>
              <div className="liquid-glass flex h-full flex-col justify-between gap-4 rounded-[var(--radius-xl)] p-6 transition-all duration-[var(--duration-base)] hover:-translate-y-0.5 hover:border-[var(--color-border-accent)] sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[var(--color-text-muted)]">
                    2021 – 2022
                  </span>
                  <span className="rounded-[var(--radius-pill)] bg-[var(--color-accent-subtle)] px-3 py-0.5 font-mono text-xs font-bold text-[var(--color-accent-text)]">
                    <span lang="en">62%</span>
                  </span>
                </div>
                <div>
                  <h3 className="type-h3 text-[var(--color-text-primary)]">
                    <span lang="en">HSLC (12th Grade)</span>
                  </h3>
                  <p className="type-body-sm mt-1.5 text-[var(--color-text-secondary)]">
                    <span lang="en">Aditya Vidyashram Residential School, Puducherry</span>
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={140}>
              <div className="liquid-glass flex h-full flex-col justify-between gap-4 rounded-[var(--radius-xl)] p-6 transition-all duration-[var(--duration-base)] hover:-translate-y-0.5 hover:border-[var(--color-border-accent)] sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[var(--color-text-muted)]">
                    2019 – 2020
                  </span>
                  <span className="rounded-[var(--radius-pill)] bg-[var(--color-accent-subtle)] px-3 py-0.5 font-mono text-xs font-bold text-[var(--color-accent-text)]">
                    <span lang="en">58%</span>
                  </span>
                </div>
                <div>
                  <h3 className="type-h3 text-[var(--color-text-primary)]">
                    <span lang="en">SSLC (10th Grade)</span>
                  </h3>
                  <p className="type-body-sm mt-1.5 text-[var(--color-text-secondary)]">
                    <span lang="en">Aditya Vidyashram Residential School, Puducherry</span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
