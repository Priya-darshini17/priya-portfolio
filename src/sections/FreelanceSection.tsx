import { BriefcaseBusiness, Building2, User } from 'lucide-react';
import { useMemo } from 'react';
import { Badge, Card, Container, Divider, SectionHeading, TextLink } from '@/components';
import { APPROVED_FREELANCE_WORK } from '@/data/showcase';
import { useLocale } from '@/features/locale/LocaleProvider';
import { getDictionary } from '@/locales';
import { resolveLocalizedText } from '@/types/showcase';
import type { FreelanceProjectType, FreelanceRecord } from '@/types/showcase';
import { isSafeHttpUrl } from '@/utils/url';

export interface FreelanceSectionProps {
  /**
   * Defaults to APPROVED_FREELANCE_WORK (strictly empty while PEND-007/008 await owner approval).
   * Protects client confidentiality: clientName is never rendered unless clientPublicationApproved === true.
   */
  readonly engagements?: readonly FreelanceRecord[];
}

const FREELANCE_SERVICE_TAGS: readonly FreelanceProjectType[] = [
  'ui-ux-design',
  'website-ui-design',
  'responsive-website-development',
  'frontend-development',
  'mobile-app-ui-design',
  'wireframing-and-prototyping',
  'landing-page',
  'website-redesign',
] as const;

export function FreelanceSection({ engagements = APPROVED_FREELANCE_WORK }: FreelanceSectionProps) {
  const { locale } = useLocale();
  const dict = getDictionary(locale);

  const approvedEngagements = useMemo(
    () => engagements.filter((item) => item.publicationApproved),
    [engagements],
  );

  const projectTypeLabel = (type: FreelanceProjectType): string => {
    switch (type) {
      case 'ui-ux-design':
        return dict.freelance.projectTypes.uiUxDesign;
      case 'website-ui-design':
        return dict.freelance.projectTypes.websiteUiDesign;
      case 'responsive-website-development':
        return dict.freelance.projectTypes.responsiveWebsiteDevelopment;
      case 'frontend-development':
        return dict.freelance.projectTypes.frontendDevelopment;
      case 'mobile-app-ui-design':
        return dict.freelance.projectTypes.mobileAppUiDesign;
      case 'wireframing-and-prototyping':
        return dict.freelance.projectTypes.wireframingAndPrototyping;
      case 'landing-page':
        return dict.freelance.projectTypes.landingPage;
      case 'website-redesign':
        return dict.freelance.projectTypes.websiteRedesign;
    }
  };

  return (
    <section id="freelance" aria-labelledby="freelance-heading" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="freelance-heading"
          index={dict.freelance.index}
          eyebrow={dict.freelance.eyebrow}
          title={dict.freelance.title}
          subtitle={dict.freelance.subtitle}
        />

        <Divider className="my-8" />

        {/* Confirmed Freelance Positioning & Service Scope (D-059) */}
        <Card variant="elevated" padding="md" className="mb-8 space-y-4">
          <p className="type-body-sm prose-measure text-[var(--color-text-secondary)]">
            {dict.freelance.scopeSummary}
          </p>
          <ul className="flex flex-wrap gap-2" aria-label={dict.freelance.serviceCategoriesLabel}>
            {FREELANCE_SERVICE_TAGS.map((tag) => (
              <li key={tag}>
                <Badge tone="neutral">{projectTypeLabel(tag)}</Badge>
              </li>
            ))}
          </ul>
        </Card>

        {approvedEngagements.length === 0 ? (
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
                <BriefcaseBusiness size={20} strokeWidth={1.5} />
              </span>
              <div className="space-y-1.5">
                <h3 className="type-h4 text-[var(--color-text-primary)]">
                  {dict.freelance.emptyTitle}
                </h3>
                <p className="type-body-sm prose-measure text-[var(--color-text-secondary)]">
                  {dict.freelance.emptyDescription}
                </p>
              </div>
            </div>
            <Badge tone="emerald" className="shrink-0">
              {dict.freelance.pendingBadge}
            </Badge>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {approvedEngagements.map((item) => {
              const ClientIcon = item.clientKind === 'organization' ? Building2 : User;
              const clientDisplay =
                item.clientPublicationApproved && item.clientName
                  ? item.clientName
                  : dict.freelance.confidentialClient;
              const hasPublicUrl = isSafeHttpUrl(item.publicUrl);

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
                    {item.approvedImage && (
                      <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
                        <img
                          src={item.approvedImage.src}
                          alt={resolveLocalizedText(item.approvedImage.alt, locale)}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover"
                        />
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge tone="emerald">{projectTypeLabel(item.projectType)}</Badge>
                      <Badge tone="neutral">
                        <ClientIcon size={12} strokeWidth={1.5} aria-hidden="true" />
                        <span>
                          {item.clientKind === 'organization'
                            ? dict.freelance.clientKinds.organization
                            : dict.freelance.clientKinds.individual}
                        </span>
                      </Badge>
                    </div>

                    <div className="space-y-1">
                      <h3 className="type-h3 text-[var(--color-text-primary)]">
                        {resolveLocalizedText(item.title, locale)}
                      </h3>
                      <p className="type-caption text-[var(--color-text-muted)]">
                        {dict.freelance.clientLabel}: {clientDisplay}
                        {item.timeline ? ` · ${item.timeline}` : ''}
                      </p>
                    </div>

                    <p className="type-body-sm prose-measure text-[var(--color-text-secondary)]">
                      {resolveLocalizedText(item.scope, locale)}
                    </p>

                    <p className="type-body-sm prose-measure text-[var(--color-text-secondary)]">
                      <span className="font-semibold text-[var(--color-text-primary)]">
                        {dict.freelance.responsibilitiesLabel}:{' '}
                      </span>
                      {resolveLocalizedText(item.responsibilities, locale)}
                    </p>

                    {item.deliverables && item.deliverables.length > 0 && (
                      <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--color-text-secondary)]">
                        {item.deliverables.map((del) => (
                          <li key={del.en}>{resolveLocalizedText(del, locale)}</li>
                        ))}
                      </ul>
                    )}

                    {item.verifiedTechnologies && item.verifiedTechnologies.length > 0 && (
                      <ul className="flex flex-wrap gap-2">
                        {item.verifiedTechnologies.map((tech) => (
                          <li key={tech}>
                            <Badge tone="neutral">
                              <span lang="en">{tech}</span>
                            </Badge>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {hasPublicUrl && (
                    <TextLink href={item.publicUrl} external showExternalIcon>
                      {dict.freelance.viewProjectLink}
                    </TextLink>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
