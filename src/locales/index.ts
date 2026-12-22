import type { SupportedLocale } from '@/types/locale';
import { enDictionary } from './en';
import type { PortfolioDictionary } from './en';
import { taDictionary } from './ta';

const DICTIONARIES: Record<SupportedLocale, PortfolioDictionary> = {
  en: enDictionary,
  ta: taDictionary,
};

export function getDictionary(locale: SupportedLocale): PortfolioDictionary {
  return DICTIONARIES[locale];
}

export type { PortfolioDictionary };
