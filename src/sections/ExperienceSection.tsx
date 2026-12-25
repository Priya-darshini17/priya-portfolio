import { Container, Reveal, SectionHeading } from '@/components';
import { useLocale } from '@/features/locale/LocaleProvider';
import { getDictionary } from '@/locales';

export interface ExperienceEntry {
  readonly id: string;
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  readonly summary: string;
}

export interface ExperienceSectionProps {
  readonly entries?: readonly ExperienceEntry[];
}

/**
 * Verified academic, hackathon, and research milestones (strictly derived from
 * Priyadarshini K.'s approved resume — zero fabricated employers or job titles).
 */
const VERIFIED_JOURNEY_MILESTONES = [
  {
    id: 'journey-ijraset',
    period: '2026',
    roleEn: 'Research Publication — ML & Generative AI',
    roleTa: 'ஆராய்ச்சி வெளியீடு — ML & Generative AI',
    orgEn: 'IJRASET (International Journal)',
    orgTa: 'IJRASET (சர்வதேச ஆராய்ச்சி இதழ்)',
    summaryEn:
      'Published research paper on "Emotional Resonance Matching for Personalized E-Commerce Re-Engagement System using Machine Learning and Generative AI".',
    summaryTa:
      'இயந்திர கற்றல் மற்றும் ஜெனரேட்டிவ் AI கொண்டு தனிப்பயனாக்கப்பட்ட மின்-வணிக மறு-ஈடுபாடு அமைப்பு குறித்த ஆராய்ச்சிக் கட்டுரை வெளியீடு.',
  },
  {
    id: 'journey-hackathons',
    period: '2025 – 2026',
    roleEn: 'UI/UX & Rapid Product Prototyping (Hackathons)',
    roleTa: 'UI/UX & விரைவு தயாரிப்பு உருவாக்கம் (ஹேக்கத்தான்கள்)',
    orgEn: 'CodeSpark (GEC Siwan) · Rablo.In · Titanium 2026 (REC)',
    orgTa: 'CodeSpark (GEC Siwan) · Rablo.In · Titanium 2026 (REC)',
    summaryEn:
      'Earned Certificate of Excellence in CodeSpark 72-Hour Build Challenge, competed in the 24-Hour UI/UX Design Hackathon, and placed 14th of 50 teams in Script Stars – Web Escape.',
    summaryTa:
      'CodeSpark 72-மணி நேர போட்டியில் சிறப்புச் சான்றிதழ், 24-மணி நேர UI/UX ஹேக்கத்தான் பங்கேற்பு மற்றும் Script Stars – Web Escape-இல் 50 அணிகளில் 14-வது இடம்.',
  },
  {
    id: 'journey-academic-builds',
    period: '2023 – Present',
    roleEn: 'Academic UI/UX Design & Frontend Project Engineering',
    roleTa: 'கல்வி சார்ந்த UI/UX வடிவமைப்பு & Frontend உருவாக்கம்',
    orgEn: 'Sri Manakula Vinayagar Engineering College, Puducherry',
    orgTa: 'ஸ்ரீ மணக்குள விநாயகர் பொறியியல் கல்லூரி, புதுச்சேரி',
    summaryEn:
      'Designed and built Medicloud (Flask + MongoDB), G-Wave mobile-first traffic optimizer (React.JS), and the AWS Lambda/S3 E-Commerce Re-Engagement System alongside B.Tech AI & Data Science studies.',
    summaryTa:
      'B.Tech AI & தரவு அறிவியல் படிப்புடன் இணைந்து Medicloud, G-Wave மற்றும் AWS Lambda/S3 மின்-வணிக மறு-ஈடுபாடு அமைப்பு ஆகிய திட்டங்களை வடிவமைத்து உருவாக்கினார்.',
  },
] as const;

/**
 * Spatial Editorial Journey Timeline (PORT-030).
 * Honestly represents verified academic, project, hackathon, and publication
 * milestones with glowing emerald timeline nodes — zero invented employers.
 */
export function ExperienceSection({ entries }: ExperienceSectionProps) {
  const { locale } = useLocale();
  const dict = getDictionary(locale);

  const items: readonly ExperienceEntry[] =
    entries && entries.length > 0
      ? entries
      : VERIFIED_JOURNEY_MILESTONES.map((m) => ({
          id: m.id,
          period: m.period,
          role: locale === 'ta' ? m.roleTa : m.roleEn,
          organization: locale === 'ta' ? m.orgTa : m.orgEn,
          summary: locale === 'ta' ? m.summaryTa : m.summaryEn,
        }));

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-[var(--color-border)] py-24 sm:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:col-span-4">
            <SectionHeading
              id="experience-heading"
              index="04"
              eyebrow={dict.experience.eyebrow}
              title={locale === 'ta' ? 'கல்வி & திட்டப் பயணம்' : 'Academic & Project Journey'}
              subtitle={
                locale === 'ta'
                  ? 'உறுதிப்படுத்தப்பட்ட திட்டங்கள், ஹேக்கத்தான்கள் மற்றும் ஆராய்ச்சி மைல்கற்கள்.'
                  : 'Verified project engineering, competitive hackathons, and published research milestones.'
              }
            />
          </Reveal>

          <div className="lg:col-span-8">
            <ol className="relative space-y-6 border-l border-[var(--color-border-strong)] pl-7 sm:pl-10">
              {items.map((entry, idx) => (
                <Reveal key={entry.id} delayMs={idx * 70}>
                  <li className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-6 -left-[35px] h-3.5 w-3.5 rounded-full border-2 border-[var(--color-canvas)] bg-[var(--color-accent-primary)] shadow-[0_0_12px_var(--color-accent-primary)] sm:-left-[47px]"
                    />
                    <div className="liquid-glass rounded-[var(--radius-xl)] p-6 transition-all duration-[var(--duration-base)] hover:-translate-y-0.5 hover:border-[var(--color-border-accent)] sm:p-7">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="type-h3 text-[var(--color-text-primary)]">{entry.role}</h3>
                        <time className="rounded-[var(--radius-pill)] bg-[var(--color-accent-subtle)] px-3 py-0.5 font-mono text-[11px] font-semibold text-[var(--color-accent-text)]">
                          {entry.period}
                        </time>
                      </div>
                      <p className="type-body-sm mt-1.5 font-medium text-[var(--color-accent-text)]">
                        {entry.organization}
                      </p>
                      <p className="type-body-sm prose-measure mt-3 text-[var(--color-text-secondary)]">
                        {entry.summary}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
