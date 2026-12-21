import { defineRouting } from 'next-intl/routing';
import { locales, defaultLocale, localePrefix } from './request';

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix,
});
