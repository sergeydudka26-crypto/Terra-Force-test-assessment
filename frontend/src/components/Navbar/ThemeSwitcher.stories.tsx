import { useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { NextIntlClientProvider } from 'next-intl';
import { Paper, ThemeProvider } from '@mui/material';
import messages from '@/langs/en.json';
import { ThemeContext } from '@/src/providers/Providers';
import { getTheme } from '@/src/theme';
import ThemeSwitcher from './ThemeSwitcher';

function InteractiveThemeSwitcher() {
  const [mode, setMode] = useState<'light' | 'dark' | 'system'>('system');
  const activeTheme = mode === 'system' ? 'light' : mode;
  const theme = useMemo(() => getTheme(activeTheme), [activeTheme]);

  return (
    <ThemeContext.Provider value={{ mode, setMode }}>
      <ThemeProvider theme={theme}>
        <Paper variant="outlined" className="rounded-lg p-4">
          <ThemeSwitcher />
        </Paper>
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

const meta = {
  title: 'Components/Navbar/ThemeSwitcher',
  component: InteractiveThemeSwitcher,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <NextIntlClientProvider locale="en" messages={messages}>
        <Story />
      </NextIntlClientProvider>
    ),
  ],
} satisfies Meta<typeof InteractiveThemeSwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {};
