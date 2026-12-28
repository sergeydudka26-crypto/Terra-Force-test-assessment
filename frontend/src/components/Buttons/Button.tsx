'use client';

import { Add, Save } from '@mui/icons-material';
import { Button as MuiButton } from '@mui/material';
import NextLink from 'next/link';
import { useTranslations } from 'next-intl';

export type ButtonVariant = 'create' | 'update';

interface ButtonProps {
  variant: ButtonVariant;
  href?: string;
}

export default function Button({ variant, href }: ButtonProps) {
  const t = useTranslations('button');
  const isCreate = variant === 'create';

  return (
    <MuiButton
      component={href ? NextLink : 'button'}
      type={href ? undefined : 'submit'}
      href={href}
      variant="contained"
      startIcon={isCreate ? <Add /> : <Save />}
      className="bg-accent rounded-md my-4!"
    >
      {t(variant)}
    </MuiButton>
  );
}
