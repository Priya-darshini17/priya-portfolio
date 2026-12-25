import { cn } from '@/utils/cn';

export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4';

export interface SectionHeadingProps {
  readonly id?: string;
  readonly as?: HeadingLevel;
  readonly index?: string;
  readonly eyebrow?: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly align?: 'left' | 'center';
  readonly className?: string;
}

const HEADING_TYPE_CLASS: Record<HeadingLevel, string> = {
  h1: 'type-h1',
  h2: 'type-h2',
  h3: 'type-h3',
  h4: 'type-h4',
};

export function SectionHeading({
  id,
  as: Tag = 'h2',
  index,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3.5',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {(index || eyebrow) && (
        <div className="inline-flex items-center gap-3 font-mono text-[11px] font-normal tracking-[var(--tracking-eyebrow)] text-[var(--color-accent-text)] uppercase">
          {index && <span>{index}</span>}
          {index && eyebrow && (
            <span aria-hidden="true" className="h-[1px] w-7 bg-[var(--color-border-accent)]" />
          )}
          {eyebrow && <span>{eyebrow}</span>}
        </div>
      )}
      <Tag id={id} className={cn(HEADING_TYPE_CLASS[Tag], 'text-[var(--color-text-primary)]')}>
        {title}
      </Tag>
      {subtitle && (
        <p className="type-body-lg prose-measure text-[var(--color-text-secondary)]">{subtitle}</p>
      )}
    </div>
  );
}
