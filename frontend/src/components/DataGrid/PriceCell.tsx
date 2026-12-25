'use client';

import { Box } from '@mui/material';
import { useLocale } from 'next-intl';

type PriceCellProps = {
  value: string | number;
};

export default function PriceCell({ value }: PriceCellProps) {
  const locale = useLocale();
  const formatted = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'USD',
  }).format(Number(value));
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-block',
        textAlign: 'right',
        minWidth: '80px',
      }}
    >
      {formatted}
    </Box>
  );
}
