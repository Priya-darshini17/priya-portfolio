import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  Container,
  IconButton,
  LanguageToggle,
  MotionToggle,
  PkMonogram,
  ThemeToggle,
} from '@/components';
import { useLocale } from '@/features/locale/LocaleProvider';
import { useActiveSection } from '@/hooks/useActiveSection';
import { getDictionary } from '@/locales';
import { cn } from '@/utils/cn';

export interface NavItemConfig {
  readonly id: string;
  readonly key:
    | 'home'
    | 'about'
    | 'skills'
    | 'services'
    | 'projects'
    | 'experience'
    | 'education'
    | 'certifications'
    | 'freelance'
    | 'contact';
  readonly implemented: boolean;
  /** Optional target anchor ID when a nav item points to a shared section (ISS-BILINGUAL-03 Option A). */
  readonly targetId?: string;
}

/**
 * All 10 approved portfolio navigation items (D-028–D-037).
 * Per ISS-BILINGUAL-03 Option A, Services links directly to #freelance where all 8 confirmed services live.
 */
export const PORTFOLIO_NAV_ITEMS: readonly NavItemConfig[] = [
  { id: 'home', key: 'home', implemented: true },
  { id: 'about', key: 'about', implemented: true },
  { id: 'skills', key: 'skills', implemented: true },
  { id: 'services', key: 'services', implemented: true, targetId: 'freelance' },
  { id: 'projects', key: 'projects', implemented: true },
  { id: 'experience', key: 'experience', implemented: true },
  { id: 'education', key: 'education', implemented: true },
  { id: 'certifications', key: 'certifications', implemented: true },
  { id: 'freelance', key: 'freelance', implemented: true },
  { id: 'contact', key: 'contact', implemented: true },
] as const;

const IMPLEMENTED_SECTION_IDS = Array.from(
  new Set(PORTFOLIO_NAV_ITEMS.map((item) => item.targetId ?? item.id)),
);

export function Header() {
  const { locale } = useLocale();
  const dict = getDictionary(locale);
  const activeId = useActiveSection(IMPLEMENTED_SECTION_IDS, 'home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-canvas)]/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-md)] focus:bg-[var(--color-accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-accent-foreground)]"
      >
        {dict.skipToContent}
      </a>

      <Container>
        <div
          className={cn(
            'flex items-center justify-between gap-2 sm:gap-3',
            locale === 'ta' ? 'min-h-[72px] py-2' : 'h-[72px]',
          )}
        >
          {/* Brand identity (compact at < 420px to prevent 320px overflow in EN & TA) */}
          <a
            href="#home"
            aria-label={dict.brand.name}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-[var(--radius-md)] py-1 text-[var(--color-text-primary)]"
          >
            <PkMonogram size="sm" decorative />
            <span className="hidden font-[var(--font-display)] text-lg font-medium tracking-tight min-[420px]:inline">
              {dict.brand.name}
            </span>
          </a>

          {/* Desktop / Laptop navigation (single-row in EN for 0 CLS; balanced wrap in TA for 0px overflow) */}
          <nav aria-label={dict.nav.ariaLabel} className="hidden min-w-0 xl:block">
            <ul
              className={cn(
                'flex items-center justify-center',
                locale === 'ta' ? 'flex-wrap gap-x-1 gap-y-1' : 'flex-nowrap gap-0.5',
              )}
            >
              {PORTFOLIO_NAV_ITEMS.map((item) => {
                const label = dict.nav.items[item.key];
                const targetId = item.targetId ?? item.id;
                const isActive = activeId === item.id;

                return (
                  <li key={item.key}>
                    <a
                      href={`#${targetId}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'inline-flex items-center whitespace-nowrap rounded-[var(--radius-md)] px-2 py-2 text-xs font-medium transition-colors duration-[var(--duration-fast)]',
                        isActive
                          ? 'bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]'
                          : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]',
                      )}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Utility controls + mobile menu button */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <LanguageToggle groupLabel={dict.controls.languageGroup} />
            <ThemeToggle
              switchToLightLabel={dict.controls.switchToLight}
              switchToDarkLabel={dict.controls.switchToDark}
            />
            <MotionToggle
              reduceLabel={dict.controls.motionReduce}
              enableLabel={dict.controls.motionEnable}
              className="hidden sm:inline-flex"
            />
            <IconButton
              aria-label={mobileOpen ? dict.nav.mobileMenuClose : dict.nav.mobileMenuOpen}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              onClick={() => {
                setMobileOpen((prev) => !prev);
              }}
              icon={
                mobileOpen ? (
                  <X size={20} strokeWidth={1.5} />
                ) : (
                  <Menu size={20} strokeWidth={1.5} />
                )
              }
              className="xl:hidden"
            />
          </div>
        </div>
      </Container>

      {/* Responsive Mobile / Tablet Navigation Panel */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-[var(--color-border)] bg-[var(--color-surface)] xl:hidden"
        >
          <Container className="py-4">
            <p className="mb-3 font-[var(--font-display)] text-base font-medium text-[var(--color-text-primary)] min-[420px]:hidden">
              {dict.brand.name}
            </p>
            <nav aria-label={dict.nav.ariaLabel}>
              <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {PORTFOLIO_NAV_ITEMS.map((item) => {
                  const label = dict.nav.items[item.key];
                  const targetId = item.targetId ?? item.id;
                  const isActive = activeId === item.id;

                  return (
                    <li key={item.key}>
                      <a
                        href={`#${targetId}`}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={() => {
                          setMobileOpen(false);
                        }}
                        className={cn(
                          'flex min-h-[44px] items-center rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]'
                            : 'text-[var(--color-text-primary)] hover:bg-[var(--color-surface-elevated)]',
                        )}
                      >
                        {label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border)] pt-4 sm:hidden">
              <span className="type-body-sm text-[var(--color-text-secondary)]">
                {dict.controls.motionReduce}
              </span>
              <MotionToggle
                reduceLabel={dict.controls.motionReduce}
                enableLabel={dict.controls.motionEnable}
              />
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
