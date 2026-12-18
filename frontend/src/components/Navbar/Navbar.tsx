'use client';

import { useAuth } from '@/src/providers/AuthProvider';
import { Box, Button, Typography, AppBar, Toolbar } from '@mui/material';
import { LanguageSwitcher } from './LanguageSwitcher';
import ThemeSwitcher from '../ThemeSwitcher';

export default function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();

  if (!isAuthenticated) return null;

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: 'background.grey',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Toolbar sx={{ justifyContent: 'flex-end' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="subtitle2">{user?.name ?? 'User'}</Typography>
          <LanguageSwitcher />
          <ThemeSwitcher />
          <Button onClick={logout} variant="outlined" size="small">
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
