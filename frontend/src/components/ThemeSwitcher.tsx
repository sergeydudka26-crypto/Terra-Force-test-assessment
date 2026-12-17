'use client';
import { useContext } from 'react';
import { IconButton, Box } from '@mui/material';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import SettingsBrightnessIcon from '@mui/icons-material/SettingsBrightness';
import { ThemeContext } from '@/src/providers/Providers';

export default function ThemeSwitcher() {
  const { mode, setMode } = useContext(ThemeContext);

  return (
    <Box sx={{ display: 'flex', gap: 1 }}>
      <IconButton onClick={() => setMode('light')} color={mode === 'light' ? 'primary' : 'inherit'}>
        <LightModeIcon fontSize="small" />
      </IconButton>
      <IconButton onClick={() => setMode('dark')} color={mode === 'dark' ? 'primary' : 'inherit'}>
        <DarkModeIcon fontSize="small" />
      </IconButton>
      <IconButton
        onClick={() => setMode('system')}
        color={mode === 'system' ? 'primary' : 'inherit'}
      >
        <SettingsBrightnessIcon fontSize="small" />
      </IconButton>
    </Box>
  );
}
