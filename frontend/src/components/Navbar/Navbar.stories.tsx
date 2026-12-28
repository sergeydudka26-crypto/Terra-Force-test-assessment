import { useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { NextIntlClientProvider } from 'next-intl';
import { ThemeProvider } from '@mui/material';
import messages from '@/langs/en.json';
import { ThemeContext } from '@/src/providers/Providers';
import { getTheme } from '@/src/theme';
import { NavbarLayout } from './Navbar';

function InteractiveNavbar() {
  const [mode, setMode] = useState<'light' | 'dark' | 'system'>('system');
  const theme = useMemo(() => getTheme(mode === 'system' ? 'light' : mode), [mode]);

  return (
    <ThemeContext.Provider value={{ mode, setMode }}>
      <ThemeProvider theme={theme}>
        <NavbarLayout userName="Lukas Bauer" onLogout={() => {}} />
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

const meta = {
  title: 'Components/Navbar/Navbar',
  component: InteractiveNavbar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <NextIntlClientProvider locale="en" messages={messages}>
        <Story />
      </NextIntlClientProvider>
    ),
  ],
} satisfies Meta<typeof InteractiveNavbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {};
