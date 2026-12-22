import { Badge, Divider, TextLink } from '@/components';
import { useLocale } from '@/features/locale/LocaleProvider';
import { getDictionary } from '@/locales';
import { resolveLocalizedText } from '@/types/showcase';
import type { ApprovedMediaAsset, CaseStudyRecord, LocalizedText } from '@/types/showcase';
import { isSafeHttpUrl } from '@/utils/url';

export interface CaseStudyPanelProps {
  readonly id: string;
  readonly caseStudy: CaseStudyRecord;
}

function MediaGrid({
  heading,
  assets,
}: {
  readonly heading: string;
  readonly assets: readonly ApprovedMediaAsset[];
}) {
  const { locale } = useLocale();
  if (assets.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <h4 className="type-body-sm font-semibold text-[var(--color-text-primary)]">{heading}</h4>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {assets.map((asset) => (
          <figure
            key={asset.src}
            className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)]"
          >
            <img
              src={asset.src}
              alt={resolveLocalizedText(asset.alt, locale)}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
            {asset.caption && (
              <figcaption className="type-caption px-3 py-2 text-[var(--color-text-muted)]">
                {resolveLocalizedText(asset.caption, locale)}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  );
}

function TextBlock({
  heading,
  content,
}: {
  readonly heading: string;
  readonly content: LocalizedText | undefined;
}) {
  const { locale } = useLocale();
  if (!content) {
    return null;
  }

  return (
    <div className="space-y-1.5">
      <h4 className="type-body-sm font-semibold text-[var(--color-text-primary)]">{heading}</h4>
      <p className="type-body-sm prose-measure text-[var(--color-text-secondary)]">
        {resolveLocalizedText(content, locale)}
      </p>
    </div>
  );
}

function BulletBlock({
  heading,
  items,
}: {
  readonly heading: string;
  readonly items: readonly LocalizedText[] | undefined;
}) {
  const { locale } = useLocale();
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      <h4 className="type-body-sm font-semibold text-[var(--color-text-primary)]">{heading}</h4>
      <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--color-text-secondary)]">
        {items.map((item) => (
          <li key={item.en} className="prose-measure">
            {resolveLocalizedText(item, locale)}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Reusable editorial Case Study panel supporting all 16 optional sections.
 * Renders strictly only the sections present in verified, owner-approved data.
 */
export function CaseStudyPanel({ id, caseStudy }: CaseStudyPanelProps) {
  const { locale } = useLocale();
  const dict = getDictionary(locale);
  const labels = dict.caseStudy;

  const validLinks = (caseStudy.links ?? []).filter((link) => isSafeHttpUrl(link.url));

  return (
    <div id={id} className="mt-5 space-y-5 border-t border-[var(--color-border)] pt-5">
      <TextBlock heading={labels.overview} content={caseStudy.overview} />
      <TextBlock heading={labels.problemStatement} content={caseStudy.problemStatement} />
      <BulletBlock heading={labels.objectives} items={caseStudy.objectives} />
      <TextBlock heading={labels.targetAudience} content={caseStudy.targetAudience} />
      <TextBlock
        heading={labels.roleAndResponsibilities}
        content={caseStudy.roleAndResponsibilities}
      />
      <TextBlock
        heading={labels.individualContribution}
        content={caseStudy.individualContribution}
      />
      <TextBlock heading={labels.researchAndDiscovery} content={caseStudy.researchAndDiscovery} />
      <TextBlock heading={labels.designProcess} content={caseStudy.designProcess} />

      {caseStudy.wireframes && caseStudy.wireframes.length > 0 && (
        <MediaGrid heading={labels.wireframes} assets={caseStudy.wireframes} />
      )}
      {caseStudy.finalUi && caseStudy.finalUi.length > 0 && (
        <MediaGrid heading={labels.finalUi} assets={caseStudy.finalUi} />
      )}

      <TextBlock heading={labels.developmentProcess} content={caseStudy.developmentProcess} />

      {caseStudy.technologyStack && caseStudy.technologyStack.length > 0 && (
        <div className="space-y-2">
          <h4 className="type-body-sm font-semibold text-[var(--color-text-primary)]">
            {labels.technologyStack}
          </h4>
          <ul className="flex flex-wrap gap-2">
            {caseStudy.technologyStack.map((tech) => (
              <li key={tech}>
                <Badge tone="neutral">
                  <span lang="en">{tech}</span>
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      )}

      <BulletBlock heading={labels.challenges} items={caseStudy.challenges} />
      <BulletBlock heading={labels.solutions} items={caseStudy.solutions} />
      <BulletBlock heading={labels.results} items={caseStudy.results} />
      <BulletBlock heading={labels.learnings} items={caseStudy.learnings} />

      {validLinks.length > 0 && (
        <>
          <Divider />
          <div className="space-y-2">
            <h4 className="type-body-sm font-semibold text-[var(--color-text-primary)]">
              {labels.projectLinks}
            </h4>
            <div className="flex flex-wrap gap-4">
              {validLinks.map((link) => (
                <TextLink key={link.url} href={link.url} external showExternalIcon>
                  {resolveLocalizedText(link.label, locale)}
                </TextLink>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
