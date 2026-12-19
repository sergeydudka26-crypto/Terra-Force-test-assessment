import type { Preview } from '@storybook/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { theme } from '../src/theme'; // Assuming this is the theme file
import '../app/globals.css';
import { mswDecorator } from 'msw-storybook-addon';

const queryClient = new QueryClient();

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#0B0C0E' },
        { name: 'light', value: '#FFFFFF' },
      ],
    },
    a11y: {
      config: { rules: [{ id: 'color-contrast', enabled: true }] },
      test: 'error',
    },
  },
  decorators: [
    (Story) => (
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Story />
        </ThemeProvider>
      </QueryClientProvider>
    ),
    mswDecorator,
  ],
};

export default preview;
