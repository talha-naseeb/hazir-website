// Hand-rolled i18n (no next-intl): two static dictionaries, one per locale.
// Copy lives in ./dictionaries — components never hardcode user-visible text.

import { en, type Dictionary } from './dictionaries/en';
import { ar } from './dictionaries/ar';
import {
  pagesEn,
  featureSlugs,
  isFeatureSlug,
  type FeatureSlug,
  type PagesDictionary,
} from './pages-en';
import { pagesAr } from './pages-ar';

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
const pagesDictionaries: Record<Locale, PagesDictionary> = { en: pagesEn, ar: pagesAr };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}

export function getPagesDictionary(lang: Locale): PagesDictionary {
  return pagesDictionaries[lang];
}

export { featureSlugs, isFeatureSlug };
export type { Dictionary, FeatureSlug, PagesDictionary };
