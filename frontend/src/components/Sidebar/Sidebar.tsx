'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/src/providers/AuthProvider';
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import StoreIcon from '@mui/icons-material/Store';
import FactoryIcon from '@mui/icons-material/Factory';
import PeopleIcon from '@mui/icons-material/People';
import Person from '@mui/icons-material/Person';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TranslateIcon from '@mui/icons-material/Translate';
import { useTranslations } from 'next-intl';

const links = [
  { href: '/', label: 'navbar.home', icon: <HomeIcon /> },
  { href: '/cars', label: 'navbar.cars', icon: <DirectionsCarIcon /> },
  { href: '/dealers', label: 'navbar.dealers', icon: <StoreIcon /> },
  { href: '/manufacturers', label: 'navbar.manufacturers', icon: <FactoryIcon /> },
  { href: '/employees', label: 'navbar.employees', icon: <PeopleIcon /> },
  { href: '/sales', label: 'navbar.sales', icon: <AttachMoneyIcon /> },
  { href: '/users', label: 'navbar.users', icon: <Person /> },
  { href: '/translates', label: 'navbar.translates', icon: <TranslateIcon /> },
] as const;

export default function Sidebar() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) return null;

  return <AuthenticatedSidebar />;
}

function AuthenticatedSidebar() {
  const pathname = usePathname();
  const t = useTranslations('frontend');

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
          backgroundColor: 'background.grey',
          borderRight: '1px solid',
          borderColor: 'divider',
        },
      }}
    >
      <List sx={{ mt: 2 }}>
        {links.map(({ href, label, icon }) => {
          const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <ListItem key={href} disablePadding>
              <ListItemButton
                component={Link}
                href={href}
                selected={isActive}
                sx={{
                  '&.Mui-selected': {
                    backgroundColor: 'action.hover',
                    '&:hover': {
                      backgroundColor: 'action.hover',
                    },
                    color: 'primary.main',
                    '& .MuiListItemIcon-root': {
                      color: 'primary.main',
                    },
                  },
                  '&:hover': { backgroundColor: 'action.hover' },
                }}
              >
                <ListItemIcon sx={{ color: 'text.secondary', minWidth: 40 }}>{icon}</ListItemIcon>
                <ListItemText primary={t(label)} primaryTypographyProps={{ fontSize: 14 }} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Drawer>
  );
}
