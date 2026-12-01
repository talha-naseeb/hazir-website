// Hand-rolled i18n (no next-intl): two static dictionaries, one per locale.
// Copy lives in ./dictionaries — components never hardcode user-visible text.

import { en, type Dictionary } from './dictionaries/en';
import { ar } from './dictionaries/ar';

export const locales = ['en', 'ar'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function otherLocale(lang: Locale): Locale {
  return lang === 'en' ? 'ar' : 'en';
}

const dictionaries: Record<Locale, Dictionary> = { en, ar };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}

export type { Dictionary };
