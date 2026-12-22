import { Award, BadgeCheck } from 'lucide-react';
import { useMemo } from 'react';
import { Badge, Card, Container, Divider, SectionHeading, TextLink } from '@/components';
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
      className="py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="certifications-heading"
          index={dict.certifications.index}
          eyebrow={dict.certifications.eyebrow}
          title={dict.certifications.title}
          subtitle={dict.certifications.subtitle}
        />

        <Divider className="my-8" />

        <div className="space-y-12">
          {/* Subsection 1: Certifications */}
          <div className="space-y-5">
            <h3 className="type-h3 text-[var(--color-text-primary)]">
              {dict.certifications.certsHeading}
            </h3>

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
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {approvedCerts.map((cert) => {
                  const hasValidUrl = isSafeHttpUrl(cert.verificationUrl);
                  return (
                    <Card
                      key={cert.id}
                      as="article"
                      variant="surface"
                      interactive
                      padding="md"
                      className="flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        {cert.approvedImage && (
                          <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
                            <img
                              src={cert.approvedImage.src}
                              alt={resolveLocalizedText(cert.approvedImage.alt, locale)}
                              loading="lazy"
                              className="aspect-[16/10] w-full object-cover"
                            />
                          </div>
                        )}
                        <div className="space-y-1">
                          <h4 className="type-h4 text-[var(--color-text-primary)]">
                            {resolveLocalizedText(cert.title, locale)}
                          </h4>
                          <p className="type-body-sm font-medium text-[var(--color-accent-text)]">
                            {cert.issuer}
                          </p>
                        </div>
                        <p className="type-caption text-[var(--color-text-muted)]">
                          {dict.certifications.issuedLabel}: {cert.issueDate}
                          {cert.expiryDate
                            ? ` · ${dict.certifications.expiresLabel}: ${cert.expiryDate}`
                            : ''}
                        </p>
                        {cert.publishCredentialId && cert.credentialId && (
                          <p className="type-caption text-[var(--color-text-muted)]">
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
                    </Card>
                  );
                })}
              </div>
            )}
          </div>

          {/* Subsection 2: Achievements & Competitions */}
          <div className="space-y-5">
            <h3 className="type-h3 text-[var(--color-text-primary)]">
              {dict.certifications.achievementsHeading}
            </h3>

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
                {approvedAchievements.map((item) => {
                  const hasValidUrl = isSafeHttpUrl(item.verificationUrl);
                  return (
                    <Card
                      key={item.id}
                      as="article"
                      variant="surface"
                      interactive
                      padding="md"
                      className="flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge tone={item.recognitionType === 'award' ? 'emerald' : 'neutral'}>
                            {recognitionLabel(item.recognitionType)}
                          </Badge>
                          <time className="type-caption text-[var(--color-text-muted)]">
                            {item.date}
                          </time>
                        </div>

                        <div className="space-y-1">
                          <h4 className="type-h4 text-[var(--color-text-primary)]">
                            {resolveLocalizedText(item.title, locale)}
                          </h4>
                          <p className="type-body-sm text-[var(--color-text-secondary)]">
                            {item.eventOrOrganization}
                          </p>
                          {item.awardOrPosition && (
                            <p className="type-body-sm font-medium text-[var(--color-accent-text)]">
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
                    </Card>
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
