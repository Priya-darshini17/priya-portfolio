import { ChevronDown, ChevronUp, FolderKanban } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Badge,
  Button,
  Card,
  CaseStudyPanel,
  Container,
  Divider,
  SectionHeading,
  TextLink,
} from '@/components';
import { APPROVED_PROJECTS } from '@/data/showcase';
import { useLocale } from '@/features/locale/LocaleProvider';
import { getDictionary } from '@/locales';
import { resolveLocalizedText } from '@/types/showcase';
import type { ProjectCategory, ProjectRecord } from '@/types/showcase';
import { cn } from '@/utils/cn';
import { isSafeHttpUrl } from '@/utils/url';

export type ProjectFilterValue = 'all' | ProjectCategory;

export interface ProjectsSectionProps {
  /**
   * Defaults to APPROVED_PROJECTS (strictly empty while PEND-005/006/007 await owner approval).
   * Only records with publicationApproved === true are ever displayed.
   */
  readonly projects?: readonly ProjectRecord[];
}

const FILTER_OPTIONS: readonly ProjectFilterValue[] = [
  'all',
  'website-ui-ux',
  'frontend-websites',
  'mobile-app-ui-ux',
] as const;

export function ProjectsSection({ projects = APPROVED_PROJECTS }: ProjectsSectionProps) {
  const { locale } = useLocale();
  const dict = getDictionary(locale);
  const [activeFilter, setActiveFilter] = useState<ProjectFilterValue>('all');
  const [expandedIds, setExpandedIds] = useState<Readonly<Record<string, boolean>>>({});

  const approvedProjects = useMemo(
    () =>
      projects.filter((project) => project.publicationApproved && project.status === 'published'),
    [projects],
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') {
      return approvedProjects;
    }
    return approvedProjects.filter((project) => project.category === activeFilter);
  }, [activeFilter, approvedProjects]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const categoryLabel = (category: ProjectFilterValue): string => {
    switch (category) {
      case 'all':
        return dict.projects.filters.all;
      case 'website-ui-ux':
        return dict.projects.filters.websiteUiUx;
      case 'frontend-websites':
        return dict.projects.filters.frontendWebsites;
      case 'mobile-app-ui-ux':
        return dict.projects.filters.mobileAppUiUx;
    }
  };

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="projects-heading"
          index={dict.projects.index}
          eyebrow={dict.projects.eyebrow}
          title={dict.projects.title}
          subtitle={dict.projects.subtitle}
        />

        <Divider className="my-8" />

        {/* Functional Category Filters */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label={dict.projects.filterGroupLabel}
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const selected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setActiveFilter(option);
                  }}
                  className={cn(
                    'min-h-[44px] cursor-pointer rounded-[var(--radius-pill)] border px-4 py-2 text-sm font-medium transition-colors duration-[var(--duration-fast)]',
                    selected
                      ? 'border-[var(--color-accent-primary)] bg-[var(--color-accent-primary)] text-[var(--color-accent-foreground)]'
                      : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-accent)] hover:text-[var(--color-text-primary)]',
                  )}
                >
                  {categoryLabel(option)}
                </button>
              );
            })}
          </div>

          <p
            role="status"
            aria-live="polite"
            className="type-caption text-[var(--color-text-muted)]"
          >
            {dict.projects.showingCount.replace('{count}', String(filteredProjects.length))}
          </p>
        </div>

        {/* Empty / Pending States vs Approved Project Cards */}
        {approvedProjects.length === 0 ? (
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
                <FolderKanban size={20} strokeWidth={1.5} />
              </span>
              <div className="space-y-1.5">
                <h3 className="type-h4 text-[var(--color-text-primary)]">
                  {dict.projects.emptyTitle}
                </h3>
                <p className="type-body-sm prose-measure text-[var(--color-text-secondary)]">
                  {dict.projects.emptyDescription}
                </p>
              </div>
            </div>
            <Badge tone="emerald" className="shrink-0">
              {dict.projects.pendingBadge}
            </Badge>
          </Card>
        ) : filteredProjects.length === 0 ? (
          <Card variant="surface" padding="lg" className="text-center">
            <h3 className="type-h4 text-[var(--color-text-primary)]">
              {dict.projects.emptyFilterTitle}
            </h3>
            <p className="type-body-sm mx-auto mt-2 prose-measure text-[var(--color-text-secondary)]">
              {dict.projects.emptyFilterDescription}
            </p>
            <div className="mt-4">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setActiveFilter('all');
                }}
              >
                {dict.projects.resetFilter}
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredProjects.map((project) => {
              const isExpanded = Boolean(expandedIds[project.id]);
              const panelId = `case-study-${project.id}`;
              const hasLiveUrl = isSafeHttpUrl(project.liveUrl);
              const hasRepoUrl = isSafeHttpUrl(project.repositoryUrl);

              return (
                <Card
                  key={project.id}
                  as="article"
                  variant="surface"
                  interactive
                  padding="md"
                  className="flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    {project.coverImage && (
                      <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
                        <img
                          src={project.coverImage.src}
                          alt={resolveLocalizedText(project.coverImage.alt, locale)}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover"
                        />
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge tone="emerald">{categoryLabel(project.category)}</Badge>
                      {project.projectDates && (
                        <span className="type-caption text-[var(--color-text-muted)]">
                          {project.projectDates}
                        </span>
                      )}
                    </div>

                    <div className="space-y-2">
                      <h3 className="type-h3 text-[var(--color-text-primary)]">
                        {resolveLocalizedText(project.title, locale)}
                      </h3>
                      <p className="type-body-sm prose-measure text-[var(--color-text-secondary)]">
                        {resolveLocalizedText(project.description, locale)}
                      </p>
                    </div>

                    {project.verifiedRole && (
                      <p className="type-caption text-[var(--color-text-muted)]">
                        <span className="font-semibold text-[var(--color-text-secondary)]">
                          {dict.projects.roleLabel}:{' '}
                        </span>
                        {resolveLocalizedText(project.verifiedRole, locale)}
                      </p>
                    )}

                    {project.verifiedTechnologies && project.verifiedTechnologies.length > 0 && (
                      <ul
                        className="flex flex-wrap gap-2"
                        aria-label={dict.projects.technologiesLabel}
                      >
                        {project.verifiedTechnologies.map((tech) => (
                          <li key={tech}>
                            <Badge tone="neutral">
                              <span lang="en">{tech}</span>
                            </Badge>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex flex-wrap items-center gap-4">
                        {hasLiveUrl && (
                          <TextLink href={project.liveUrl} external showExternalIcon>
                            {dict.projects.liveLink}
                          </TextLink>
                        )}
                        {hasRepoUrl && (
                          <TextLink href={project.repositoryUrl} external showExternalIcon>
                            {dict.projects.repoLink}
                          </TextLink>
                        )}
                      </div>

                      {project.caseStudy && (
                        <Button
                          variant="secondary"
                          size="sm"
                          aria-expanded={isExpanded}
                          aria-controls={panelId}
                          onClick={() => {
                            toggleExpand(project.id);
                          }}
                          rightIcon={
                            isExpanded ? (
                              <ChevronUp size={16} strokeWidth={1.5} />
                            ) : (
                              <ChevronDown size={16} strokeWidth={1.5} />
                            )
                          }
                        >
                          {isExpanded ? dict.projects.hideCaseStudy : dict.projects.viewCaseStudy}
                        </Button>
                      )}
                    </div>

                    {project.caseStudy && isExpanded && (
                      <CaseStudyPanel id={panelId} caseStudy={project.caseStudy} />
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
