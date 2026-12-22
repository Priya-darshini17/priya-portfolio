import { Code2, PenTool, Terminal } from 'lucide-react';
import { Badge, Card, Container, Divider, SectionHeading } from '@/components';
import { useLocale } from '@/features/locale/LocaleProvider';
import { getDictionary } from '@/locales';

/**
 * Confirmed Owner Skills Inventory (D-053–D-055).
 * STRICT RULE: Never add unconfirmed technologies (e.g., React, Next.js) or
 * invented skill percentages to Priyadarshini's public skill inventory.
 */
const CONFIRMED_SKILL_GROUPS = [
  {
    key: 'design' as const,
    icon: PenTool,
    skills: ['Figma', 'Canva', 'Framer'] as const,
  },
  {
    key: 'frontend' as const,
    icon: Code2,
    skills: ['JavaScript', 'HTML', 'CSS', 'Tailwind CSS'] as const,
  },
  {
    key: 'development' as const,
    icon: Terminal,
    skills: ['VS Code'] as const,
  },
] as const;

export function SkillsSection() {
  const { locale } = useLocale();
  const dict = getDictionary(locale);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="skills-heading"
          index={dict.skills.index}
          eyebrow={dict.skills.eyebrow}
          title={dict.skills.title}
          subtitle={dict.skills.subtitle}
        />

        <Divider className="my-8" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CONFIRMED_SKILL_GROUPS.map(({ key, icon: Icon, skills }) => {
            const groupCopy = dict.skills.groups[key];
            return (
              <Card
                key={key}
                variant="surface"
                interactive
                padding="md"
                className="flex flex-col gap-5"
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-accent)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]"
                  >
                    <Icon size={18} strokeWidth={1.5} />
                  </span>
                  <div className="space-y-1">
                    <h3 className="type-h4 text-[var(--color-text-primary)]">{groupCopy.title}</h3>
                    <p className="type-body-sm text-[var(--color-text-secondary)]">
                      {groupCopy.description}
                    </p>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-2 pt-1" aria-label={groupCopy.title}>
                  {skills.map((skill) => (
                    <li key={skill}>
                      <Badge tone="neutral">
                        <span lang="en">{skill}</span>
                      </Badge>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
