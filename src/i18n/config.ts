/**
 * i18n configuration and helpers.
 * English is the default locale and is served from the site root (no /en prefix).
 * Bangla is served from /bn/.
 */
import en from './en.json';
import bn from './bn.json';

export const DEFAULT_LOCALE = 'en' as const;
export type Locale = 'en' | 'bn';

export const LOCALES: Locale[] = ['en', 'bn'];

export const dictionaries = { en, bn } as const;
export type Dict = typeof en;

/** Per-locale metadata for <html> attrs, SEO, and the language switcher. */
export const localeMeta: Record<
  Locale,
  { htmlLang: string; dir: 'ltr' | 'rtl'; ogLocale: string; label: string; nativeLabel: string }
> = {
  en: { htmlLang: 'en', dir: 'ltr', ogLocale: 'en_US', label: 'English', nativeLabel: 'English' },
  bn: { htmlLang: 'bn', dir: 'ltr', ogLocale: 'bn_BD', label: 'Bangla', nativeLabel: 'বাংলা' },
};

/** Get the dictionary for a locale. */
export function getDict(locale: Locale): Dict {
  return dictionaries[locale] as Dict;
}

/** Build the home path for a locale ('' root for en, '/bn/' for bn). */
export function localeHome(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '/' : `/${locale}/`;
}

/**
 * Absolute URL for a locale's home, given the canonical site origin.
 * Used for hreflang alternates and canonical tags.
 */
export function localeUrl(site: string | URL | undefined, locale: Locale): string {
  const origin = (site ? new URL(site).origin : 'https://nanoprocessor.net');
  return locale === DEFAULT_LOCALE ? `${origin}/` : `${origin}/${locale}/`;
}
