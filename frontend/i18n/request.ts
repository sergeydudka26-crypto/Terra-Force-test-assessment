import { defaultLocale, locales } from '@/langs/locales';
import type { Locale } from '@/langs/locales';

export { defaultLocale, locales };
export type { Locale } from '@/langs/locales';
export const localePrefix = 'never';

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}
