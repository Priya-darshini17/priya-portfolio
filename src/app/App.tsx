import { ArrowUpRight } from 'lucide-react';
import { useCallback, useState } from 'react';
import { BackToTop, Container, IntroReveal, PkMonogram, SpotlightCursor } from '@/components';
import { SITE_IDENTITY } from '@/constants/site';
import { LocaleProvider, useLocale } from '@/features/locale/LocaleProvider';
import { MotionProvider } from '@/features/motion/MotionProvider';
import { ThemeProvider } from '@/features/theme/ThemeProvider';
import { EmeraldUniverseStage } from '@/features/universe3d/EmeraldUniverseStage';
import { getDictionary } from '@/locales';
import {
  AboutSection,
  CertificationsAchievementsSection,
  EducationSection,
  ExperienceSection,
  Header,
  HeroSection,
  ProjectsSection,
  SkillsSection,
} from '@/sections';

function CorePortfolioShell() {
  const { locale } = useLocale();
  const dict = getDictionary(locale);
  const currentYear = new Date().getFullYear();
  const [connectFocusSignal, setConnectFocusSignal] = useState(0);

  const handleContactTrigger = useCallback(() => {
    setConnectFocusSignal((prev) => prev + 1);
    const robotEl = document.getElementById('robot-concierge');
    if (robotEl && typeof robotEl.scrollIntoView === 'function') {
      robotEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col text-[var(--color-text-primary)]">
      {/* Persistent Section-Aware 3D Emerald Spatial Universe */}
      <EmeraldUniverseStage />
      {/* Subtle tactile film grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 bg-editorial-grain"
      />
      <IntroReveal />
      <SpotlightCursor />
      <Header onContactClick={handleContactTrigger} />

      <main id="main-content" className="relative z-10 flex-1">
        <HeroSection
          projectsAvailable
          contactAvailable
          resumeHref={SITE_IDENTITY.resumeHref}
          connectFocusSignal={connectFocusSignal}
          onContactClick={handleContactTrigger}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <CertificationsAchievementsSection />
      </main>

      {/* Distinctive Studio Closing Footer */}
      <footer className="relative z-10 overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-canvas)]/75 pt-16 pb-10 backdrop-blur-md">
        {/* Emerald horizon light line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-[1px] w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[var(--color-accent-primary)] to-transparent opacity-70"
        />

        <Container>
          <div className="flex flex-col justify-between gap-10 border-b border-[var(--color-border)] pb-12 lg:flex-row lg:items-end">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3">
                <PkMonogram size="sm" decorative />
                <span className="font-mono text-[11px] tracking-[var(--tracking-eyebrow)] text-[var(--color-accent-text)] uppercase">
                  {dict.brand.location}
                </span>
              </div>
              <p className="font-[var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
                {dict.brand.name}
              </p>
              <p className="type-body-sm max-w-[44ch] text-[var(--color-text-secondary)]">
                {dict.brand.positioning} — {dict.brand.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#projects"
                className="editorial-underline text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              >
                {dict.nav.items.projects}
              </a>
              <a
                href="#skills"
                className="editorial-underline text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              >
                {dict.nav.items.skills}
              </a>
              <button
                type="button"
                onClick={handleContactTrigger}
                className="editorial-underline cursor-pointer text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              >
                Connect with Me
              </button>
              <a
                href={SITE_IDENTITY.resumeHref}
                download
                className="editorial-underline inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent-text)]"
              >
                <span>{dict.hero.secondaryCtaResume}</span>
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 pt-8 sm:flex-row sm:items-center">
            <p className="type-caption text-[var(--color-text-muted)]">
              &copy; {currentYear} {dict.footer.copyright}
            </p>
            <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] text-[var(--color-text-muted)]">
              <a
                href={SITE_IDENTITY.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--color-accent-text)]"
              >
                LinkedIn
              </a>
              <a
                href={SITE_IDENTITY.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--color-accent-text)]"
              >
                GitHub
              </a>
              <a
                href={SITE_IDENTITY.socialLinks.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--color-accent-text)]"
              >
                Behance
              </a>
            </div>
          </div>
        </Container>
      </footer>

      <BackToTop />
    </div>
  );
}

/**
 * Priyadarshini K. Premium 3D Liquid-Glass Portfolio Application (PORT-030).
 */
export function App() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <MotionProvider>
          <CorePortfolioShell />
        </MotionProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}

export default App;
