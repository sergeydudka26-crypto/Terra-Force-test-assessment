import React from 'react';
import { defaultLocale, isLocale } from '@/i18n/request';
import { languages } from '@/src/config/languages';
import { MenuItem, Select, SelectChangeEvent, Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';

export const LanguageSwitcher: React.FC = () => {
  const t = useTranslations('frontend');
  const cookieLocale =
    typeof document !== 'undefined'
      ? document.cookie
          .split('; ')
          .find((row) => row.startsWith('NEXT_LOCALE='))
          ?.split('=')[1]
      : undefined;
  const currentLocale = cookieLocale && isLocale(cookieLocale) ? cookieLocale : defaultLocale;

  const handleChange = (event: SelectChangeEvent) => {
    const langCode = event.target.value;
    if (!isLocale(langCode)) {
      throw new Error(`Unsupported locale selected: ${langCode}`);
    }

    document.cookie = `NEXT_LOCALE=${langCode}; path=/; max-age=31536000`;
    localStorage.setItem('locale', langCode);
    window.location.reload();
  };

  return (
    <Select
      value={currentLocale}
      onChange={handleChange}
      variant="standard"
      disableUnderline
      autoWidth={true}
      SelectDisplayProps={{
        className: 'language-switcher-display',
        'aria-label': t('navbar.language'),
      }}
    >
      {languages.map((lang) => (
        <MenuItem key={lang.code} value={lang.code} className="flex items-center gap-3">
          <Box
            component="img"
            src={lang.flag}
            alt={lang.name}
            width={32}
            height={20}
            className="border rounded-sm"
          />
          <Typography variant="body2">{lang.name}</Typography>
        </MenuItem>
      ))}
    </Select>
  );
};
