'use client';

import { useContext } from 'react';
import { Box } from '@mui/material';
import { ThemeContext } from '@/src/providers/Providers';
import IconButton from '@/src/components/IconButtons/IconButton';

export default function ThemeSwitcher() {
  const { mode, setMode } = useContext(ThemeContext);

  return (
    <Box className="flex gap-1">
      <IconButton
        variant="theme-light"
        selected={mode === 'light'}
        onClick={() => setMode('light')}
      />
      <IconButton variant="theme-dark" selected={mode === 'dark'} onClick={() => setMode('dark')} />
      <IconButton
        variant="theme-system"
        selected={mode === 'system'}
        onClick={() => setMode('system')}
      />
    </Box>
  );
}
