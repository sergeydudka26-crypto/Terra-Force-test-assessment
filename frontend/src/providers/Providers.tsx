'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, useMemo, createContext } from 'react';
import { AuthProvider } from './AuthProvider';
import { ThemeProvider, useMediaQuery, CssBaseline } from '@mui/material';
import { getTheme } from '../theme';

export const ThemeContext = createContext({
  mode: 'system' as 'light' | 'dark' | 'system',
  setMode: (mode: 'light' | 'dark' | 'system') => {},
});

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
  const [mode, setMode] = useState<'light' | 'dark' | 'system'>('system');

  const themeMode = useMemo(() => {
    if (mode === 'system') return prefersDarkMode ? 'dark' : 'light';
    return mode;
  }, [mode, prefersDarkMode]);

  const theme = useMemo(() => getTheme(themeMode), [themeMode]);

  return (
    <ThemeContext.Provider value={{ mode, setMode }}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ThemeContext.Provider>
  );
}
