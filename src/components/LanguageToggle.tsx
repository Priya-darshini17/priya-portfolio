import { useLocale } from '@/features/locale/LocaleProvider';
import { cn } from '@/utils/cn';

export interface LanguageToggleProps {
  readonly groupLabel?: string;
  readonly className?: string;
}

/**
 * Accessible English / Tamil segmented language switcher wired to LocaleProvider (D-017–D-020).
 */
export function LanguageToggle({
  groupLabel = 'Language selection',
  className,
}: LanguageToggleProps) {
  const { locale, setLocale } = useLocale();

  return (
    <div
      role="group"
      aria-label={groupLabel}
      className={cn(
        'inline-flex min-h-[44px] items-center rounded-[var(--radius-pill)] border border-[var(--color-border)] bg-[var(--color-surface)] p-1',
        className,
      )}
    >
      <button
        type="button"
        aria-pressed={locale === 'en'}
        onClick={() => {
          setLocale('en');
        }}
        className={cn(
          'min-h-[36px] min-w-[40px] cursor-pointer rounded-[var(--radius-pill)] px-3 text-xs font-semibold transition-colors duration-[var(--duration-fast)]',
          locale === 'en'
            ? 'bg-[var(--color-accent-primary)] text-[var(--color-accent-foreground)]'
            : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
        )}
      >
        EN
      </button>
      <button
        type="button"
        lang="ta"
        aria-pressed={locale === 'ta'}
        onClick={() => {
          setLocale('ta');
        }}
        className={cn(
          'min-h-[36px] min-w-[48px] cursor-pointer rounded-[var(--radius-pill)] px-3 text-xs font-semibold transition-colors duration-[var(--duration-fast)]',
          locale === 'ta'
            ? 'bg-[var(--color-accent-primary)] text-[var(--color-accent-foreground)]'
            : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
        )}
      >
        தமிழ்
      </button>
    </div>
  );
}
