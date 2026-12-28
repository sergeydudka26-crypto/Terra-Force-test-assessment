import { locales } from '@/langs/locales';
import type { Locale } from '@/langs/locales';

const languageDetails: Record<Locale, { name: string; flag: string }> = {
  en: { name: 'English', flag: '/flags/United States.jpg' },
  uk: { name: 'Українська', flag: '/flags/Ukraine.jpg' },
  es: { name: 'Español', flag: '/flags/Spain.jpg' },
  fr: { name: 'Français', flag: '/flags/France.jpg' },
  de: { name: 'Deutsch', flag: '/flags/Germany.jpg' },
};

export const languages = locales.map((code) => ({
  code,
  ...languageDetails[code],
}));
