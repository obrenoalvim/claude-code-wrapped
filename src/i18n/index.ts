import { getLocale, setLocale, onLocaleChange, type Locale } from './locale';
import { STRINGS, PERSONAS, WEEKDAY_PLURAL, type Dict, type PersonaKey } from './strings';

export type { Locale, Dict, PersonaKey };
export { getLocale, setLocale, onLocaleChange };

export function t(key: keyof Dict): string {
  return STRINGS[getLocale()][key];
}

export function personaText(key: PersonaKey, locale: Locale = getLocale()): { label: string; line: string } {
  return PERSONAS[key][locale];
}

export function weekdayPlural(idx: number, locale: Locale = getLocale()): string {
  return WEEKDAY_PLURAL[locale][idx] ?? WEEKDAY_PLURAL[locale][0];
}
