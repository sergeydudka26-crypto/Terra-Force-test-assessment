'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useAuth } from '@/src/providers/AuthProvider';
import { request, ApiError } from '@/src/api/client';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import { Box, Button, TextField, Typography, Container } from '@mui/material';

export default function LoginPage() {
  const t = useTranslations('frontend');
  const { showSnackbar } = useSnackbar();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await request<{ access_token: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      login(data.access_token);
    } catch (err: unknown) {
      let message = t('error.login_failed');
      if (err instanceof ApiError) {
        message = err.message || message;
      }
      showSnackbar(message, 'error');
    }
  };

  return (
    <Container maxWidth="xs">
      <Box className="mt-[100px] flex flex-col items-center">
        <Typography component="h1" variant="h5">
          Sign in
        </Typography>
        <Box component="form" onSubmit={handleSubmit} className="mt-4">
          <TextField
            margin="normal"
            required
            fullWidth
            label="Email Address"
            autoComplete="email"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" fullWidth variant="contained" className="mt-4 mb-2">
            Sign In
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
