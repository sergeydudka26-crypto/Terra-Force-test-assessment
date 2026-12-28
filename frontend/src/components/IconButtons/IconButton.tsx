'use client';

import {
  ArrowBack,
  DarkMode,
  Delete,
  Edit,
  LightMode,
  SettingsBrightness,
} from '@mui/icons-material';
import { IconButton as MuiIconButton } from '@mui/material';
import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';

export type IconButtonVariant =
  'edit' | 'delete' | 'back' | 'theme-light' | 'theme-dark' | 'theme-system';

interface IconButtonProps {
  variant: IconButtonVariant;
  onClick: () => void;
  selected?: boolean;
  label?: string;
}

const icons: Record<IconButtonVariant, ReactNode> = {
  edit: <Edit fontSize="small" />,
  delete: <Delete fontSize="small" />,
  back: <ArrowBack fontSize="small" />,
  'theme-light': <LightMode fontSize="medium" />,
  'theme-dark': <DarkMode fontSize="medium" />,
  'theme-system': <SettingsBrightness fontSize="medium" />,
};

const translationKeys: Record<IconButtonVariant, string> = {
  edit: 'edit',
  delete: 'delete',
  back: 'back',
  'theme-light': 'theme_light',
  'theme-dark': 'theme_dark',
  'theme-system': 'theme_system',
};

export default function IconButton({
  variant,
  onClick,
  selected,
  label: customLabel,
}: IconButtonProps) {
  const t = useTranslations('button');
  const label = customLabel ?? t(translationKeys[variant]);
  const isThemeVariant = variant.startsWith('theme-');
  const color =
    variant === 'delete'
      ? 'error'
      : variant === 'edit'
        ? 'primary'
        : isThemeVariant && selected
          ? 'secondary'
          : 'inherit';

  return (
    <MuiIconButton
      type="button"
      onClick={onClick}
      color={color}
      size={isThemeVariant ? 'medium' : 'small'}
      className={
        isThemeVariant ? 'border border-transparent aria-pressed:border-current' : undefined
      }
      title={label}
      aria-label={label}
      aria-pressed={isThemeVariant ? selected : undefined}
    >
      {icons[variant]}
    </MuiIconButton>
  );
}
