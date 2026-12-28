'use client';

import { useAuth } from '@/src/providers/AuthProvider';
import { Box, Button, Typography, AppBar, Toolbar } from '@mui/material';
import { LanguageSwitcher } from './LanguageSwitcher';
import ThemeSwitcher from './ThemeSwitcher';
import { useTranslations } from 'next-intl';

interface NavbarLayoutProps {
  onLogout: () => void;
}

export function NavbarLayout({ onLogout }: NavbarLayoutProps) {
  const t = useTranslations('frontend');
  const { user } = useAuth();

  const userName = user?.employee?.full_name ?? user?.name;

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: 'background.grey',
        borderBottom: '1px solid',
        borderColor: 'divider',
        color: 'text.primary',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <LanguageSwitcher />
          <ThemeSwitcher />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="subtitle2" sx={{ whiteSpace: 'nowrap' }}>
            {userName || t('navbar.user')}
          </Typography>
          <Button onClick={onLogout} variant="outlined" size="small">
            {t('navbar.logout')}
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();

  if (!isAuthenticated) return null;

  return (
    <NavbarLayout userName={user?.employee?.full_name || user?.name || null} onLogout={logout} />
  );
}
