'use client';

import { defaultLocale, isLocale } from '@/i18n/request';
import type { Locale } from '@/i18n/request';
import { createContext, ReactNode, useEffect, useState } from 'react';
import { IntlProvider as NextIntlProvider } from 'next-intl';
import enMessages from '@/langs/en.json';

interface IntlContextType {
  locale: Locale;
  messages: Record<string, unknown>;
}

const IntlContext = createContext<IntlContextType>({
  locale: defaultLocale,
  messages: enMessages,
});

export const IntlProvider = ({ children }: { children: ReactNode }) => {
  const [locale, _setLocale] = useState<Locale>(() => {
    if (typeof window === 'undefined') return defaultLocale;
    const cookie = document.cookie.split('; ').find((row) => row.startsWith('NEXT_LOCALE='));
    const value = cookie?.split('=')[1];
    return value && isLocale(value) ? value : defaultLocale;
  });

  const [messages, setMessages] = useState<Record<string, unknown>>(enMessages);

  useEffect(() => {
    let active = true;

    import(`@/langs/${locale}.json`)
      .then((mod) => {
        if (active) setMessages(mod.default ?? mod);
      })
      .catch(() => {
        if (active) setMessages(enMessages);
      });

    return () => {
      active = false;
    };
  }, [locale]);

  return (
    <IntlContext.Provider value={{ locale, messages }}>
      <NextIntlProvider locale={locale} messages={messages}>
        {children}
      </NextIntlProvider>
    </IntlContext.Provider>
  );
};
