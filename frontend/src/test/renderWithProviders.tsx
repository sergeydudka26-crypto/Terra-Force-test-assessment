import { render, RenderOptions, RenderResult } from '@testing-library/react';
import React, { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Providers } from '@/src/providers/Providers';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false },
    mutations: { retry: false },
  },
});

const Wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <Providers>{children}</Providers>
  </QueryClientProvider>
);

export const renderWithProviders = (
  ui: React.ReactElement,
  options?: RenderOptions,
): RenderResult => render(ui, { wrapper: Wrapper, ...options });

export { screen } from '@testing-library/react';
export { fireEvent } from '@testing-library/react';
