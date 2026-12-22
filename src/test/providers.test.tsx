import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { LanguageToggle, ThemeToggle } from '@/components';
import { STORAGE_KEYS } from '@/constants/site';
import { LocaleProvider, useLocale } from '@/features/locale/LocaleProvider';
import { MotionProvider, useMotion } from '@/features/motion/MotionProvider';
import { ThemeProvider } from '@/features/theme/ThemeProvider';

function MotionProbe() {
  const { isReduced, preference, toggleReducedMotion } = useMotion();
  return (
    <div>
      <span data-testid="motion-state">{`${preference}:${String(isReduced)}`}</span>
      <button type="button" onClick={toggleReducedMotion}>
        Toggle Motion
      </button>
    </div>
  );
}

function LocaleProbe() {
  const { locale } = useLocale();
  return <span data-testid="locale-state">{locale}</span>;
}

describe('Design System Providers (Theme, Locale, Motion)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.classList.remove('dark');
    document.documentElement.setAttribute('lang', 'en');
    document.documentElement.removeAttribute('data-motion');
  });

  it('toggles between dark and light theme, updates document attributes, and persists preference', () => {
    render(
      <ThemeProvider initialTheme="dark">
        <ThemeToggle />
      </ThemeProvider>,
    );

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    const toggle = screen.getByRole('button', { name: /switch to light theme/i });
    fireEvent.click(toggle);

    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(window.localStorage.getItem(STORAGE_KEYS.theme)).toBe('light');
  });

  it('defaults to English, switches to Tamil, updates html lang, and persists preference', () => {
    render(
      <LocaleProvider>
        <LocaleProbe />
        <LanguageToggle />
      </LocaleProvider>,
    );

    expect(screen.getByTestId('locale-state')).toHaveTextContent('en');
    expect(document.documentElement.getAttribute('lang')).toBe('en');

    const tamilButton = screen.getByRole('button', { name: 'தமிழ்' });
    fireEvent.click(tamilButton);

    expect(screen.getByTestId('locale-state')).toHaveTextContent('ta');
    expect(document.documentElement.getAttribute('lang')).toBe('ta');
    expect(tamilButton).toHaveAttribute('aria-pressed', 'true');
    expect(window.localStorage.getItem(STORAGE_KEYS.locale)).toBe('ta');
  });

  it('allows manual reduced-motion toggle and persists data-motion attribute', () => {
    render(
      <MotionProvider initialPreference="full">
        <MotionProbe />
      </MotionProvider>,
    );

    expect(screen.getByTestId('motion-state')).toHaveTextContent('full:false');
    fireEvent.click(screen.getByRole('button', { name: 'Toggle Motion' }));

    expect(screen.getByTestId('motion-state')).toHaveTextContent('reduced:true');
    expect(document.documentElement.getAttribute('data-motion')).toBe('reduced');
    expect(window.localStorage.getItem(STORAGE_KEYS.motion)).toBe('reduced');
  });
});
