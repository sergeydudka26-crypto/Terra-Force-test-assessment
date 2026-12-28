'use client';

import { useContext, useEffect, useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/src/providers/AuthProvider';
import { ApiError } from '@/src/api/client';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import { Box, Button, Container, Paper, TextField, Typography } from '@mui/material';
import ThemeSwitcher from '@/src/components/Navbar/ThemeSwitcher';
import { ThemeContext } from '@/src/providers/Providers';

export default function LoginPage() {
  const t = useTranslations('frontend');
  const { showSnackbar } = useSnackbar();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { isAuthenticated, login } = useAuth();
  const { mode } = useContext(ThemeContext);
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await login(email, password);
    } catch (err: unknown) {
      let message = t('error.login_failed');
      if (err instanceof ApiError) {
        message = err.message || message;
      }
      showSnackbar(message, 'error');
    }
  };

  return (
    <Container maxWidth="xs" className="py-12">
      <Paper
        component="section"
        variant="outlined"
        aria-labelledby="login-title"
        data-theme-mode={mode}
        className="rounded-lg p-6"
      >
        <Box className="mb-6 flex items-center justify-between gap-4">
          <Typography id="login-title" component="h1" variant="h5">
            {t('auth.login.title')}
          </Typography>
          <ThemeSwitcher />
        </Box>
        <Box component="form" onSubmit={handleSubmit} className="flex flex-col gap-4">
          <TextField
            margin="none"
            required
            fullWidth
            label={t('auth.login.email')}
            autoComplete="email"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            margin="none"
            required
            fullWidth
            label={t('auth.login.password')}
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" fullWidth variant="contained">
            {t('auth.login.submit')}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
