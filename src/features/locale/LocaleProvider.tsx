import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { STORAGE_KEYS } from '@/constants/site';
import { getDictionary } from '@/locales';
import { DEFAULT_LOCALE } from '@/types/locale';
import type { SupportedLocale } from '@/types/locale';

export interface LocaleContextValue {
  readonly locale: SupportedLocale;
  readonly setLocale: (next: SupportedLocale) => void;
  readonly toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readInitialLocale(): SupportedLocale {
  if (typeof window === 'undefined') {
    return DEFAULT_LOCALE;
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEYS.locale);
    if (stored === 'en' || stored === 'ta') {
      return stored;
    }
  } catch {
    // Ignore storage read restrictions.
  }
  return DEFAULT_LOCALE;
}

function applyLocaleToDocument(locale: SupportedLocale): void {
  if (typeof document === 'undefined') {
    return;
  }
  document.documentElement.setAttribute('lang', locale);
  const { meta } = getDictionary(locale);
  document.title = meta.title;
  const descriptionTag = document.querySelector('meta[name="description"]');
  if (descriptionTag) {
    descriptionTag.setAttribute('content', meta.description);
  }
}

export interface LocaleProviderProps {
  readonly children: ReactNode;
  readonly initialLocale?: SupportedLocale;
}

export function LocaleProvider({ children, initialLocale }: LocaleProviderProps) {
  const [locale, setLocaleState] = useState<SupportedLocale>(
    () => initialLocale ?? readInitialLocale(),
  );

  useEffect(() => {
    applyLocaleToDocument(locale);
  }, [locale]);

  const setLocale = useCallback((next: SupportedLocale) => {
    setLocaleState(next);
    applyLocaleToDocument(next);
    try {
      window.localStorage.setItem(STORAGE_KEYS.locale, next);
    } catch {
      // Ignore storage write restrictions.
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'en' ? 'ta' : 'en');
  }, [locale, setLocale]);

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, setLocale, toggleLocale }),
    [locale, setLocale, toggleLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error('useLocale must be used within a LocaleProvider.');
  }
  return ctx;
}
