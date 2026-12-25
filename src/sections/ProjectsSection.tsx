import { ChevronDown, ChevronUp, FolderKanban } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Badge,
  Button,
  Card,
  CaseStudyPanel,
  Container,
  ProjectVisualMockup,
  Reveal,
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
  readonly projects?: readonly ProjectRecord[];
}

const FILTER_OPTIONS: readonly ProjectFilterValue[] = [
  'all',
  'website-ui-ux',
  'frontend-websites',
  'mobile-app-ui-ux',
] as const;

/**
 * Premium Digital Product Case-Study Showcase (PORT-030).
 * Presents each verified project with its own distinct architectural composition,
 * 3D-perspective tilted liquid-glass mockup frame, verified tech stack, safe
 * external repository link, and expandable case-study breakdown.
 */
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
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[var(--color-border)] bg-[var(--color-band)]/20 py-24 sm:py-32"
    >
      <Container>
        <div className="flex flex-col gap-8 border-b border-[var(--color-border)] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              id="projects-heading"
              index={dict.projects.index}
              eyebrow={dict.projects.eyebrow}
              title={dict.projects.title}
              subtitle={dict.projects.subtitle}
            />
          </Reveal>

          {/* Liquid-Glass Filter Pills */}
          <div className="flex flex-col items-start gap-2.5 lg:items-end">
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
                      'min-h-[40px] cursor-pointer rounded-[var(--radius-pill)] border px-4 py-1.5 text-xs font-semibold transition-all duration-[var(--duration-fast)]',
                      selected
                        ? 'border-[var(--color-accent-primary)] bg-[var(--color-accent-primary)] text-[var(--color-accent-foreground)]'
                        : 'liquid-glass text-[var(--color-text-secondary)] hover:border-[var(--color-border-accent)] hover:text-[var(--color-text-primary)]',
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
              className="font-mono text-[11px] text-[var(--color-text-muted)]"
            >
              {dict.projects.showingCount.replace('{count}', String(filteredProjects.length))}
            </p>
          </div>
        </div>

        <div className="mt-14">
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
            <div className="liquid-glass space-y-4 rounded-[var(--radius-xl)] p-8">
              <div className="space-y-1.5">
                <h3 className="type-h4 text-[var(--color-text-primary)]">
                  {dict.projects.emptyFilterTitle}
                </h3>
                <p className="type-body-sm prose-measure text-[var(--color-text-secondary)]">
                  {dict.projects.emptyFilterDescription}
                </p>
              </div>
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
          ) : (
            <div className="space-y-16">
              {filteredProjects.map((project, idx) => {
                const isExpanded = Boolean(expandedIds[project.id]);
                const hasLiveUrl = isSafeHttpUrl(project.liveUrl);
                const hasRepoUrl = isSafeHttpUrl(project.repositoryUrl);
                const isFullWidthBanner = project.id === 'ecommerce-re-engagement';
                const isRightVisual = project.id === 'g-wave-traffic-optimizer';

                return (
                  <Reveal key={project.id}>
                    <article className="liquid-glass group overflow-hidden rounded-[var(--radius-xl)] p-6 transition-all duration-[var(--duration-base)] hover:border-[var(--color-border-accent)] sm:p-8 lg:p-10">
                      {isFullWidthBanner ? (
                        <div className="space-y-8">
                          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                            <div className="space-y-3 lg:col-span-7">
                              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--color-accent-text)]">
                                <span>0{idx + 1}</span>
                                <span aria-hidden="true">/</span>
                                <span>{categoryLabel(project.category)}</span>
                                {project.projectDates && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-[var(--color-text-muted)]">
                                      {project.projectDates}
                                    </span>
                                  </>
                                )}
                              </div>
                              <h3 className="type-h1 text-[var(--color-text-primary)]">
                                {resolveLocalizedText(project.title, locale)}
                              </h3>
                            </div>
                            <div className="space-y-3 lg:col-span-5">
                              {project.verifiedRole && (
                                <p className="font-mono text-xs tracking-wide text-[var(--color-accent-text)] uppercase">
                                  {dict.projects.roleLabel}:{' '}
                                  {resolveLocalizedText(project.verifiedRole, locale)}
                                </p>
                              )}
                              <p className="type-body text-[var(--color-text-secondary)]">
                                {resolveLocalizedText(project.description, locale)}
                              </p>
                            </div>
                          </div>

                          <ProjectVisualMockup projectId={project.id} />

                          <div className="flex flex-col justify-between gap-5 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                            {project.verifiedTechnologies &&
                              project.verifiedTechnologies.length > 0 && (
                                <ul
                                  aria-label={dict.projects.technologiesLabel}
                                  className="flex flex-wrap gap-2"
                                >
                                  {project.verifiedTechnologies.map((tech) => (
                                    <li
                                      key={tech}
                                      className="rounded-[var(--radius-pill)] border border-[var(--color-border)] bg-[var(--color-canvas)]/70 px-3 py-1 font-mono text-[11px] text-[var(--color-text-secondary)]"
                                    >
                                      <span lang="en">{tech}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}

                            <div className="flex flex-wrap items-center gap-5">
                              {project.caseStudy && (
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  aria-expanded={isExpanded}
                                  aria-controls={`case-study-${project.id}`}
                                  rightIcon={
                                    isExpanded ? (
                                      <ChevronUp size={16} strokeWidth={1.5} />
                                    ) : (
                                      <ChevronDown size={16} strokeWidth={1.5} />
                                    )
                                  }
                                  onClick={() => {
                                    toggleExpand(project.id);
                                  }}
                                >
                                  {isExpanded
                                    ? dict.projects.hideCaseStudy
                                    : dict.projects.viewCaseStudy}
                                </Button>
                              )}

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
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                          <div
                            className={cn(
                              isRightVisual ? 'lg:order-2 lg:col-span-7' : 'lg:col-span-7',
                            )}
                          >
                            {project.coverImage ? (
                              <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]">
                                <img
                                  src={project.coverImage.src}
                                  alt={resolveLocalizedText(project.coverImage.alt, locale)}
                                  loading="lazy"
                                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                                />
                              </div>
                            ) : (
                              <ProjectVisualMockup projectId={project.id} />
                            )}
                          </div>

                          <div
                            className={cn(
                              'flex flex-col gap-5',
                              isRightVisual ? 'lg:order-1 lg:col-span-5' : 'lg:col-span-5',
                            )}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                              <span className="text-[var(--color-accent-text)]">
                                0{idx + 1} / {categoryLabel(project.category)}
                              </span>
                              {project.projectDates && (
                                <span className="text-[var(--color-text-muted)]">
                                  {project.projectDates}
                                </span>
                              )}
                            </div>

                            <div className="space-y-3">
                              <h3 className="type-h2 text-[var(--color-text-primary)]">
                                {resolveLocalizedText(project.title, locale)}
                              </h3>
                              {project.verifiedRole && (
                                <p className="font-mono text-xs tracking-wide text-[var(--color-accent-text)] uppercase">
                                  {dict.projects.roleLabel}:{' '}
                                  {resolveLocalizedText(project.verifiedRole, locale)}
                                </p>
                              )}
                              <p className="type-body prose-measure text-[var(--color-text-secondary)]">
                                {resolveLocalizedText(project.description, locale)}
                              </p>
                            </div>

                            {project.verifiedTechnologies &&
                              project.verifiedTechnologies.length > 0 && (
                                <ul
                                  aria-label={dict.projects.technologiesLabel}
                                  className="flex flex-wrap gap-2"
                                >
                                  {project.verifiedTechnologies.map((tech) => (
                                    <li
                                      key={tech}
                                      className="rounded-[var(--radius-pill)] border border-[var(--color-border)] bg-[var(--color-canvas)]/70 px-3 py-1 font-mono text-[11px] text-[var(--color-text-secondary)]"
                                    >
                                      <span lang="en">{tech}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}

                            <div className="flex flex-wrap items-center gap-5 border-t border-[var(--color-border)] pt-5">
                              {project.caseStudy && (
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  aria-expanded={isExpanded}
                                  aria-controls={`case-study-${project.id}`}
                                  rightIcon={
                                    isExpanded ? (
                                      <ChevronUp size={16} strokeWidth={1.5} />
                                    ) : (
                                      <ChevronDown size={16} strokeWidth={1.5} />
                                    )
                                  }
                                  onClick={() => {
                                    toggleExpand(project.id);
                                  }}
                                >
                                  {isExpanded
                                    ? dict.projects.hideCaseStudy
                                    : dict.projects.viewCaseStudy}
                                </Button>
                              )}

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
                          </div>
                        </div>
                      )}

                      {project.caseStudy && isExpanded && (
                        <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-canvas)]/75 p-6 sm:p-8">
                          <CaseStudyPanel
                            id={`case-study-${project.id}`}
                            caseStudy={project.caseStudy}
                          />
                        </div>
                      )}
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
