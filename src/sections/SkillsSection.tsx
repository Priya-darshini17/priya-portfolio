import { Code2, Database, Layers, Wrench } from 'lucide-react';
import { useState } from 'react';
import { Container, Reveal, SectionHeading } from '@/components';
import { useLocale } from '@/features/locale/LocaleProvider';
import { getDictionary } from '@/locales';
import { cn } from '@/utils/cn';

type ConstellationGroupKey = 'uiux' | 'frontend' | 'backend' | 'tools';

interface SkillGroupDef {
  readonly key: ConstellationGroupKey;
  readonly index: string;
  readonly icon: typeof Layers;
  readonly titleEn: string;
  readonly titleTa: string;
  readonly descEn: string;
  readonly descTa: string;
  readonly skills: readonly { readonly name: string; readonly role: string }[];
}

/**
 * All 12 owner-confirmed resume skills organized into the 4 approved PORT-030
 * skill constellation domains (zero unconfirmed skills, zero fake percentages).
 */
const SKILL_CONSTELLATION: readonly SkillGroupDef[] = [
  {
    key: 'uiux',
    index: '01',
    icon: Layers,
    titleEn: 'UI/UX & Design',
    titleTa: 'UI/UX & வடிவமைப்பு',
    descEn: 'Wireframing, interactive prototyping, and visual interface systems.',
    descTa: 'வயர்ஃபிரேமிங், ஊடாடும் முன்மாதிரி மற்றும் காட்சி இடைமுக அமைப்புகள்.',
    skills: [
      { name: 'Figma', role: 'Interface Systems & Prototyping' },
      { name: 'Adobe XD', role: 'UI Wireframing & Flows' },
      { name: 'Framer', role: 'Interactive Web Layouts' },
    ],
  },
  {
    key: 'frontend',
    index: '02',
    icon: Code2,
    titleEn: 'Frontend Development',
    titleTa: 'Frontend உருவாக்கம்',
    descEn: 'Semantic architecture, responsive layouts, and interactive web engineering.',
    descTa: 'சொற்பொருள் கட்டமைப்பு, அனைத்துத் திரைகளுக்கும் ஏற்படும் வலை உருவாக்கம்.',
    skills: [
      { name: 'HTML', role: 'Semantic Document Structure' },
      { name: 'CSS', role: 'Responsive Layout & Styling' },
      { name: 'JavaScript', role: 'Interactive Web Logic' },
      { name: 'Tailwind CSS', role: 'Utility Design Systems' },
    ],
  },
  {
    key: 'backend',
    index: '03',
    icon: Database,
    titleEn: 'Programming & Backend',
    titleTa: 'நிரலாக்கம் & தரவுத்தளம்',
    descEn: 'Core programming, data foundations, and relational database querying.',
    descTa: 'அடிப்படை நிரலாக்கம், தரவு அறிவியல் மற்றும் தொடர்புத் தரவுத்தளம்.',
    skills: [
      { name: 'Python', role: 'Programming & Data Science' },
      { name: 'MySQL', role: 'Relational Database Systems' },
    ],
  },
  {
    key: 'tools',
    index: '04',
    icon: Wrench,
    titleEn: 'Tools & Creative Software',
    titleTa: 'கருவிகள் & படைப்பு மென்பொருள்',
    descEn: '3D modeling, visual graphic creation, and daily engineering workflow.',
    descTa: '3D வடிவமைப்பு, காட்சி கிராபிக்ஸ் மற்றும் அன்றாட உருவாக்கக் கருவிகள்.',
    skills: [
      { name: 'Blender', role: '3D Designing & Modeling' },
      { name: 'Canva', role: 'Visual Communication & Assets' },
      { name: 'VS Code', role: 'Primary Code Environment' },
    ],
  },
] as const;

/**
 * Interactive Modular 4-Group Skill Constellation (PORT-030).
 * Replaces ordinary grids and progress bars with an interactive spatial domain
 * selector and illuminated liquid-glass skill nodes.
 */
export function SkillsSection() {
  const { locale } = useLocale();
  const dict = getDictionary(locale);
  const [selectedGroup, setSelectedGroup] = useState<'all' | ConstellationGroupKey>('all');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const visibleGroups =
    selectedGroup === 'all'
      ? SKILL_CONSTELLATION
      : SKILL_CONSTELLATION.filter((g) => g.key === selectedGroup);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-[var(--color-border)] py-24 sm:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Interactive Constellation Navigator (4 cols) */}
          <div className="space-y-8 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <Reveal>
              <SectionHeading
                id="skills-heading"
                index={dict.skills.index}
                eyebrow={dict.skills.eyebrow}
                title={dict.skills.title}
                subtitle={dict.skills.subtitle}
              />
            </Reveal>

            <div
              role="group"
              aria-label={dict.skills.title}
              className="flex flex-wrap gap-2 lg:flex-col lg:items-stretch"
            >
              <button
                type="button"
                aria-pressed={selectedGroup === 'all'}
                onClick={() => {
                  setSelectedGroup('all');
                }}
                className={cn(
                  'flex min-h-[44px] cursor-pointer items-center justify-between rounded-[var(--radius-md)] border px-4 py-2.5 text-left text-xs font-semibold transition-all duration-[var(--duration-fast)]',
                  selectedGroup === 'all'
                    ? 'border-[var(--color-accent-primary)] bg-[var(--color-accent-primary)] text-[var(--color-accent-foreground)] shadow-[var(--shadow-subtle)]'
                    : 'liquid-glass text-[var(--color-text-secondary)] hover:border-[var(--color-border-accent)] hover:text-[var(--color-text-primary)]',
                )}
              >
                <span>{locale === 'ta' ? 'அனைத்து பிரிவுகள்' : 'All Domains'}</span>
                <span className="ml-2 font-mono text-[11px]">12</span>
              </button>

              {SKILL_CONSTELLATION.map((group) => {
                const Icon = group.icon;
                const active = selectedGroup === group.key;
                const title = locale === 'ta' ? group.titleTa : group.titleEn;
                return (
                  <button
                    key={group.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedGroup(group.key);
                    }}
                    className={cn(
                      'flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-[var(--radius-md)] border px-4 py-2.5 text-left text-xs font-semibold transition-all duration-[var(--duration-fast)]',
                      active
                        ? 'border-[var(--color-accent-primary)] bg-[var(--color-accent-primary)] text-[var(--color-accent-foreground)] shadow-[var(--shadow-subtle)]'
                        : 'liquid-glass text-[var(--color-text-secondary)] hover:border-[var(--color-border-accent)] hover:text-[var(--color-text-primary)]',
                    )}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon size={14} strokeWidth={1.7} aria-hidden="true" />
                      <span>{title}</span>
                    </span>
                    <span className="font-mono text-[11px]">0{group.skills.length}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Modular Liquid-Glass Skill Constellation Stage (8 cols) */}
          <div className="space-y-6 lg:col-span-8">
            {visibleGroups.map((group) => {
              const Icon = group.icon;
              const title = locale === 'ta' ? group.titleTa : group.titleEn;
              const description = locale === 'ta' ? group.descTa : group.descEn;

              return (
                <Reveal key={group.key}>
                  <div className="liquid-glass relative overflow-hidden rounded-[var(--radius-xl)] p-6 sm:p-7">
                    <div className="flex flex-col justify-between gap-2 border-b border-[var(--color-border)] pb-4 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]"
                        >
                          <Icon size={17} strokeWidth={1.7} />
                        </span>
                        <div>
                          <p className="font-mono text-[10px] tracking-widest text-[var(--color-accent-text)]">
                            {group.index}
                          </p>
                          <h3 className="type-h4 text-[var(--color-text-primary)]">{title}</h3>
                        </div>
                      </div>
                      <p className="type-caption max-w-[38ch] text-[var(--color-text-muted)]">
                        {description}
                      </p>
                    </div>

                    <ul
                      aria-label={title}
                      className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
                    >
                      {group.skills.map(({ name, role }) => {
                        const isHighlighted = hoveredSkill === name;
                        return (
                          <li
                            key={name}
                            onMouseEnter={() => {
                              setHoveredSkill(name);
                            }}
                            onMouseLeave={() => {
                              setHoveredSkill(null);
                            }}
                            className={cn(
                              'group flex flex-col justify-between gap-2 rounded-[var(--radius-md)] border bg-[var(--color-canvas)]/70 p-4 transition-all duration-[var(--duration-fast)]',
                              isHighlighted
                                ? '-translate-y-1 border-[var(--color-accent-primary)] bg-[var(--color-surface)] shadow-[0_0_24px_-8px_var(--color-studio-glow)]'
                                : 'border-[var(--color-border)] hover:-translate-y-0.5 hover:border-[var(--color-border-accent)]',
                            )}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                lang="en"
                                className="font-[var(--font-display)] text-base font-semibold text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--color-accent-text)]"
                              >
                                {name}
                              </span>
                              <span
                                aria-hidden="true"
                                className={cn(
                                  'h-2 w-2 rounded-full transition-colors',
                                  isHighlighted
                                    ? 'bg-[var(--color-accent-primary)] shadow-[0_0_8px_var(--color-accent-primary)]'
                                    : 'bg-[var(--color-border-strong)]',
                                )}
                              />
                            </div>
                            <span
                              lang="en"
                              className="font-mono text-[11px] text-[var(--color-text-muted)]"
                            >
                              {role}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
