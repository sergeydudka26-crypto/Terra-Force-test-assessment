import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Sidebar from './Sidebar';
import * as AuthProvider from '@/src/providers/AuthProvider';
import { renderWithProviders } from '@/src/test/renderWithProviders';

vi.mock('@/src/providers/AuthProvider', async () => {
  const actual = await vi.importActual<typeof AuthProvider>('@/src/providers/AuthProvider');
  return {
    ...actual,
    useAuth: vi.fn(),
  };
});

describe('Sidebar', () => {
  beforeEach(() => {
    vi.mocked(AuthProvider.useAuth).mockReturnValue({
      token: 'fake-token',
      user: { id: 1, name: 'Test User', email: 'test@example.com' },
      login: vi.fn(async () => {}),
      logout: vi.fn(),
      isAuthenticated: true,
      status: 'authenticated',
      isLoading: false,
    });
  });

  it('renders the translated translations menu item', () => {
    renderWithProviders(<Sidebar />);

    expect(screen.getByRole('link', { name: 'Translations' })).toHaveAttribute(
      'href',
      '/translates',
    );
  });
});
