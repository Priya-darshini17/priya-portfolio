import { Award, BadgeCheck } from 'lucide-react';
import { useMemo } from 'react';
import { Badge, Card, Container, Reveal, SectionHeading, TextLink } from '@/components';
import { APPROVED_ACHIEVEMENTS, APPROVED_CERTIFICATIONS } from '@/data/showcase';
import { useLocale } from '@/features/locale/LocaleProvider';
import { getDictionary } from '@/locales';
import { resolveLocalizedText } from '@/types/showcase';
import type {
  AchievementRecognitionType,
  AchievementRecord,
  CertificationRecord,
} from '@/types/showcase';
import { isSafeHttpUrl } from '@/utils/url';

export interface CertificationsAchievementsSectionProps {
  readonly certifications?: readonly CertificationRecord[];
  readonly achievements?: readonly AchievementRecord[];
}

/**
 * Layered Liquid-Glass Credential & Recognition Gallery (PORT-030).
 * Presents document-inspired glass credential plaques alongside editorial
 * recognition panels for verified hackathons and the IJRASET publication.
 */
export function CertificationsAchievementsSection({
  certifications = APPROVED_CERTIFICATIONS,
  achievements = APPROVED_ACHIEVEMENTS,
}: CertificationsAchievementsSectionProps) {
  const { locale } = useLocale();
  const dict = getDictionary(locale);

  const approvedCerts = useMemo(
    () => certifications.filter((item) => item.publicationApproved),
    [certifications],
  );
  const approvedAchievements = useMemo(
    () => achievements.filter((item) => item.publicationApproved),
    [achievements],
  );

  const recognitionLabel = (type: AchievementRecognitionType): string => {
    switch (type) {
      case 'award':
        return dict.certifications.recognitionTypes.award;
      case 'recognition':
        return dict.certifications.recognitionTypes.recognition;
      case 'participation':
        return dict.certifications.recognitionTypes.participation;
    }
  };

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-t border-[var(--color-border)] py-24 sm:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="certifications-heading"
            index="06"
            eyebrow={dict.certifications.eyebrow}
            title={dict.certifications.title}
            subtitle={dict.certifications.subtitle}
          />
        </Reveal>

        <div className="mt-14 space-y-16">
          {/* Subsection 1: Document-Inspired Glass Credential Plaques */}
          <div className="space-y-6">
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border)] pb-3">
              <h3 className="type-h3 text-[var(--color-text-primary)]">
                {dict.certifications.certsHeading}
              </h3>
              <span className="font-mono text-xs text-[var(--color-accent-text)]">
                0{approvedCerts.length}
              </span>
            </div>

            {approvedCerts.length === 0 ? (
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
                    <BadgeCheck size={20} strokeWidth={1.5} />
                  </span>
                  <div className="space-y-1.5">
                    <h4 className="type-h4 text-[var(--color-text-primary)]">
                      {dict.certifications.certsEmptyTitle}
                    </h4>
                    <p className="type-body-sm prose-measure text-[var(--color-text-secondary)]">
                      {dict.certifications.certsEmptyDescription}
                    </p>
                  </div>
                </div>
                <Badge tone="emerald" className="shrink-0">
                  {dict.certifications.pendingBadge}
                </Badge>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {approvedCerts.map((cert, idx) => {
                  const hasValidUrl = isSafeHttpUrl(cert.verificationUrl);
                  return (
                    <Reveal key={cert.id} delayMs={idx * 60}>
                      <article className="liquid-glass group flex h-full flex-col justify-between gap-5 rounded-[var(--radius-xl)] p-6 transition-all duration-[var(--duration-base)] hover:-translate-y-1 hover:border-[var(--color-border-accent)]">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span
                              aria-hidden="true"
                              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]"
                            >
                              <BadgeCheck size={17} strokeWidth={1.6} />
                            </span>
                            <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                              0{idx + 1}
                            </span>
                          </div>

                          <div className="space-y-1.5">
                            <h4 className="font-[var(--font-display)] text-lg leading-snug font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-text)]">
                              {resolveLocalizedText(cert.title, locale)}
                            </h4>
                            <p className="font-mono text-xs font-semibold tracking-wider text-[var(--color-accent-text)] uppercase">
                              {cert.issuer}
                            </p>
                          </div>

                          {cert.issueDate && (
                            <p className="font-mono text-[11px] text-[var(--color-text-muted)]">
                              {dict.certifications.issuedLabel}: {cert.issueDate}
                              {cert.expiryDate
                                ? ` · ${dict.certifications.expiresLabel}: ${cert.expiryDate}`
                                : ''}
                            </p>
                          )}
                          {cert.publishCredentialId && cert.credentialId && (
                            <p className="font-mono text-[11px] text-[var(--color-text-muted)]">
                              {dict.certifications.credentialIdLabel}: {cert.credentialId}
                            </p>
                          )}
                          {cert.description && (
                            <p className="type-body-sm text-[var(--color-text-secondary)]">
                              {resolveLocalizedText(cert.description, locale)}
                            </p>
                          )}
                        </div>

                        {hasValidUrl && (
                          <TextLink href={cert.verificationUrl} external showExternalIcon>
                            {dict.certifications.verifyLink}
                          </TextLink>
                        )}
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>

          {/* Subsection 2: Achievements, Hackathons & IJRASET Publication */}
          <div className="space-y-6">
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border)] pb-3">
              <h3 className="type-h3 text-[var(--color-text-primary)]">
                {dict.certifications.achievementsHeading}
              </h3>
              <span className="font-mono text-xs text-[var(--color-accent-text)]">
                0{approvedAchievements.length}
              </span>
            </div>

            {approvedAchievements.length === 0 ? (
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
                    <Award size={20} strokeWidth={1.5} />
                  </span>
                  <div className="space-y-1.5">
                    <h4 className="type-h4 text-[var(--color-text-primary)]">
                      {dict.certifications.achievementsEmptyTitle}
                    </h4>
                    <p className="type-body-sm prose-measure text-[var(--color-text-secondary)]">
                      {dict.certifications.achievementsEmptyDescription}
                    </p>
                  </div>
                </div>
                <Badge tone="emerald" className="shrink-0">
                  {dict.certifications.pendingBadge}
                </Badge>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {approvedAchievements.map((item, idx) => {
                  const hasValidUrl = isSafeHttpUrl(item.verificationUrl);
                  return (
                    <Reveal key={item.id} delayMs={idx * 60}>
                      <article className="liquid-glass flex h-full flex-col justify-between gap-5 rounded-[var(--radius-xl)] p-7 transition-all duration-[var(--duration-base)] hover:-translate-y-0.5 hover:border-[var(--color-border-accent)]">
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                            <div className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-accent-subtle)] px-3 py-0.5 text-[var(--color-accent-text)]">
                              <span aria-hidden="true">0{idx + 1} ·</span>
                              <span>{recognitionLabel(item.recognitionType)}</span>
                            </div>
                            {item.date && (
                              <time className="text-[var(--color-text-muted)]">{item.date}</time>
                            )}
                          </div>

                          <div className="space-y-2">
                            <h4 className="type-h3 text-[var(--color-text-primary)]">
                              {resolveLocalizedText(item.title, locale)}
                            </h4>
                            <p className="type-body-sm text-[var(--color-text-secondary)]">
                              {item.eventOrOrganization}
                            </p>
                            {item.awardOrPosition && (
                              <p className="font-mono text-xs font-bold text-[var(--color-accent-text)]">
                                {resolveLocalizedText(item.awardOrPosition, locale)}
                              </p>
                            )}
                          </div>

                          {item.description && (
                            <p className="type-body-sm prose-measure text-[var(--color-text-secondary)]">
                              {resolveLocalizedText(item.description, locale)}
                            </p>
                          )}
                        </div>

                        {hasValidUrl && (
                          <TextLink href={item.verificationUrl} external showExternalIcon>
                            {dict.certifications.verifyLink}
                          </TextLink>
                        )}
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
