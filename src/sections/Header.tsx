import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Container, IconButton, PkMonogram, ThemeToggle } from '@/components';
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
  readonly targetId?: string;
}

export const PORTFOLIO_NAV_ITEMS: readonly NavItemConfig[] = [
  { id: 'home', key: 'home', implemented: true },
  { id: 'about', key: 'about', implemented: true },
  { id: 'skills', key: 'skills', implemented: true },
  { id: 'projects', key: 'projects', implemented: true },
  { id: 'experience', key: 'experience', implemented: true },
  { id: 'education', key: 'education', implemented: true },
  { id: 'certifications', key: 'certifications', implemented: true },
  { id: 'contact', key: 'contact', implemented: true, targetId: 'home' },
] as const;

const SCROLL_SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'certifications',
] as const;

export interface HeaderProps {
  readonly onContactClick?: () => void;
}

/**
 * Full-Width Frosted Glassmorphism Header (PORT-030 Final Polish).
 * - No outer capsule/eclipse border box.
 * - Cleanly removes Tamil language toggle & Motion play/pause toggle per owner request.
 * - Clicking "Contact" smoothly scrolls to the Hero and points directly to the 3D Robot.
 */
export function Header({ onContactClick }: HeaderProps) {
  const { locale } = useLocale();
  const dict = getDictionary(locale);
  const activeId = useActiveSection(SCROLL_SECTION_IDS, 'home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable > 0) {
        setScrollRatio(Math.min(Math.max(window.scrollY / scrollable, 0), 1));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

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

  const handleContactAction = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMobileOpen(false);
    onContactClick?.();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-glass-border)] bg-[var(--color-glass-strong)] backdrop-blur-2xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-[var(--color-accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-accent-foreground)]"
      >
        {dict.skipToContent}
      </a>

      <Container>
        <div className="flex h-[68px] items-center justify-between gap-3">
          {/* Brand Identity */}
          <a
            href="#home"
            aria-label={dict.brand.name}
            className="group inline-flex shrink-0 items-center gap-2.5 py-1 text-[var(--color-text-primary)]"
          >
            <PkMonogram size="sm" decorative />
            <span className="hidden font-[var(--font-display)] text-base font-semibold tracking-tight transition-colors group-hover:text-[var(--color-accent-text)] min-[400px]:inline">
              {dict.brand.name}
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav aria-label={dict.nav.ariaLabel} className="hidden min-w-0 lg:block">
            <ul className="flex flex-nowrap items-center justify-center gap-1 xl:gap-2">
              {PORTFOLIO_NAV_ITEMS.map((item) => {
                const label = dict.nav.items[item.key];
                const isContact = item.key === 'contact';
                const targetId = item.targetId ?? item.id;
                const isActive = !isContact && activeId === item.id;

                return (
                  <li key={item.key}>
                    <a
                      href={`#${targetId}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={isContact ? handleContactAction : undefined}
                      className={cn(
                        'editorial-underline inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-[var(--duration-fast)]',
                        isActive
                          ? 'text-[var(--color-accent-text)]'
                          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
                      )}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Theme Toggle + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle
              switchToLightLabel={dict.controls.switchToLight}
              switchToDarkLabel={dict.controls.switchToDark}
            />
            <IconButton
              aria-label={mobileOpen ? dict.nav.mobileMenuClose : dict.nav.mobileMenuOpen}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              icon={
                mobileOpen ? (
                  <X size={20} strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
                )
              }
              onClick={() => {
                setMobileOpen((prev) => !prev);
              }}
              className="lg:hidden"
            />
          </div>
        </div>
      </Container>

      {/* Hairline emerald scroll progress track */}
      <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
        <div
          className="h-full origin-left bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-mint-highlight)] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${String(scrollRatio)})` }}
        />
      </div>

      {/* Glassmorphism Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-[var(--color-glass-border)] bg-[var(--color-glass-strong)] backdrop-blur-2xl lg:hidden"
        >
          <Container className="py-5">
            <nav aria-label={dict.nav.ariaLabel}>
              <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {PORTFOLIO_NAV_ITEMS.map((item, idx) => {
                  const label = dict.nav.items[item.key];
                  const isContact = item.key === 'contact';
                  const targetId = item.targetId ?? item.id;
                  const isActive = !isContact && activeId === item.id;

                  return (
                    <li key={item.key}>
                      <a
                        href={`#${targetId}`}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={
                          isContact
                            ? handleContactAction
                            : () => {
                                setMobileOpen(false);
                              }
                        }
                        className={cn(
                          'flex min-h-[46px] items-center justify-between rounded-[var(--radius-md)] border px-4 py-2.5 text-sm font-medium transition-colors',
                          isActive
                            ? 'border-[var(--color-border-accent)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]'
                            : 'border-transparent text-[var(--color-text-secondary)] hover:border-[var(--color-border)] hover:bg-[var(--color-surface)]/70 hover:text-[var(--color-text-primary)]',
                        )}
                      >
                        <span>{label}</span>
                        <span
                          aria-hidden="true"
                          className="font-mono text-[11px] text-[var(--color-text-muted)]"
                        >
                          0{idx + 1}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
