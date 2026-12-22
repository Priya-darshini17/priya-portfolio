export type SupportedLocale = 'en' | 'ta';

export const DEFAULT_LOCALE: SupportedLocale = 'en';

export const SUPPORTED_LOCALES: readonly SupportedLocale[] = ['en', 'ta'] as const;

export type ThemeMode = 'dark' | 'light';

export type MotionPreference = 'system' | 'reduced' | 'full';
