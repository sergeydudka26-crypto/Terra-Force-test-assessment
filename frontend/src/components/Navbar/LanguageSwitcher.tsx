import React from 'react';
import { languages } from '../../config/languages';
import { MenuItem, Select, SelectChangeEvent, Box, Typography } from '@mui/material';

export const LanguageSwitcher: React.FC = () => {
  const currentLocale =
    typeof document !== 'undefined'
      ? document.cookie
          .split('; ')
          .find((row) => row.startsWith('NEXT_LOCALE='))
          ?.split('=')[1] || 'en'
      : 'en';

  const handleChange = (event: SelectChangeEvent) => {
    const langCode = event.target.value;
    document.cookie = `NEXT_LOCALE=${langCode}; path=/; max-age=31536000`;
    window.location.reload();
  };

  return (
    <Select
      value={currentLocale}
      onChange={handleChange}
      variant="standard"
      disableUnderline
      autoWidth={true}
      inputProps={{ className: 'flex gap-3 items-center' }}
    >
      {languages.map((lang) => (
        <MenuItem key={lang.code} value={lang.code} className="flex items-center gap-3">
          <Box
            component="img"
            src={lang.flag}
            alt={lang.name}
            className="h-5 w-8 border rounded-sm"
          />
          <Typography variant="body2">{lang.name}</Typography>
        </MenuItem>
      ))}
    </Select>
  );
};
