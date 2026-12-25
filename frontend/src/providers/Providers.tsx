'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createContext, useState, useMemo } from 'react';
import { AuthProvider } from './AuthProvider';
import { ThemeProvider, useMediaQuery, CssBaseline } from '@mui/material';
import { getTheme } from '../theme';
import { ConfirmProvider } from './ConfirmProvider';
import { SnackbarProvider } from './SnackbarProvider';
import { IntlProvider } from './IntlProvider';

export const ThemeContext = createContext<{
  mode: 'light' | 'dark' | 'system';
  setMode: (mode: 'light' | 'dark' | 'system') => void;
}>({
  mode: 'system',
  setMode: () => {},
});

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const [mode, setMode] = useState<'light' | 'dark' | 'system'>('system');
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');

  const themeMode = useMemo<'light' | 'dark'>(() => {
    if (mode === 'system') return prefersDarkMode ? 'dark' : 'light';
    return mode;
  }, [mode, prefersDarkMode]);

  const theme = useMemo(() => getTheme(themeMode), [themeMode]);

  return (
    <ThemeContext.Provider value={{ mode, setMode }}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <IntlProvider>
            <ThemeProvider theme={theme}>
              <CssBaseline />
              <ConfirmProvider>
                <SnackbarProvider>{children}</SnackbarProvider>
              </ConfirmProvider>
            </ThemeProvider>
          </IntlProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ThemeContext.Provider>
  );
}
