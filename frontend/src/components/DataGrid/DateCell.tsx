'use client';

import { useLocale } from 'next-intl';

type DateCellProps = {
  value: string | Date | null | undefined;
};

export default function DateCell({ value }: DateCellProps) {
  const locale = useLocale();

  if (!value) {
    return '';
  }

  const formatted = new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(value));

  return formatted;
}
