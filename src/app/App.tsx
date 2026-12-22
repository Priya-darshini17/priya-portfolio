import {
  BackToTop,
  Button,
  Container,
  Divider,
  PkMonogram,
  PrivacyPreferenceCentre,
} from '@/components';
import { LocaleProvider, useLocale } from '@/features/locale/LocaleProvider';
import { MotionProvider } from '@/features/motion/MotionProvider';
import { PrivacyProvider, usePrivacy } from '@/features/privacy/PrivacyProvider';
import { ThemeProvider } from '@/features/theme/ThemeProvider';
import { getDictionary } from '@/locales';
import {
  AboutSection,
  CertificationsAchievementsSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  FreelanceSection,
  Header,
  HeroSection,
  ProjectsSection,
  SkillsSection,
} from '@/sections';

function CorePortfolioShell() {
  const { locale } = useLocale();
  const { consent, openPreferences } = usePrivacy();
  const dict = getDictionary(locale);
  const currentYear = new Date().getFullYear();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <Header />

      <main id="main-content" className="flex-1">
        <HeroSection projectsAvailable contactAvailable />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <CertificationsAchievementsSection />
        <FreelanceSection />
        <ContactSection />
      </main>

      <footer
        className={`mt-8 border-t border-[var(--color-border)] py-8 ${
          !consent.decided ? 'pb-40 sm:pb-28' : ''
        }`}
      >
        <Container>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <PkMonogram size="xs" decorative />
              <p className="type-caption text-[var(--color-text-secondary)]">
                &copy; {currentYear} {dict.footer.copyright}
              </p>
            </div>
            <Divider orientation="horizontal" className="sm:hidden" />
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="link" size="sm" onClick={openPreferences}>
                {dict.privacy.footerTrigger}
              </Button>
            </div>
          </div>
        </Container>
      </footer>

      <BackToTop />
      <PrivacyPreferenceCentre />
    </div>
  );
}

/**
 * Portfolio Application (PORT-006).
 * Includes Header/Nav, Hero (static SVG ribbon fallback), About, Skills, Projects,
 * Experience, Education, Certifications & Achievements, Freelance Work, Contact
 * (EmailJS boundary), and Bilingual Privacy Preference Centre (consent-gated GA4).
 * WebGL 3D ribbon remains scheduled for PORT-007.
 */
export function App() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <MotionProvider>
          <PrivacyProvider>
            <CorePortfolioShell />
          </PrivacyProvider>
        </MotionProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}

export default App;
