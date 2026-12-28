import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Navbar from './Navbar';
import * as AuthProvider from '@/src/providers/AuthProvider';
import { renderWithProviders } from '@/src/test/renderWithProviders';
import type { User } from '@/src/types/User';

vi.mock('@/src/providers/AuthProvider', async () => {
  const actual = await vi.importActual<typeof AuthProvider>('@/src/providers/AuthProvider');
  return {
    ...actual,
    useAuth: vi.fn(),
  };
});

describe('Navbar', () => {
  const user: User = {
    id: 1,
    name: 'Admin',
    email: 'admin@example.com',
    employee: { full_name: 'Lukas Bauer' },
  };

  beforeEach(() => {
    vi.mocked(AuthProvider.useAuth).mockReturnValue({
      token: 'fake-token',
      user,
      login: vi.fn(async () => {}),
      logout: vi.fn(),
      isAuthenticated: true,
      status: 'authenticated',
      isLoading: false,
    });
  });

  it('shows the employee full name and places theme/language controls before account actions', () => {
    renderWithProviders(<Navbar />);

    expect(screen.getByText('Lukas Bauer')).toBeInTheDocument();
    expect(screen.queryByText('Admin')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Logout' })).toBeInTheDocument();
    const languageSelector = screen.getByRole('combobox', { name: 'Language' });
    expect(languageSelector).toHaveClass('language-switcher-display');
    expect(getComputedStyle(languageSelector).display).toBe('flex');
    expect(getComputedStyle(languageSelector).alignItems).toBe('center');
    const languageFlag = screen.getByRole('img', { name: 'English' });
    expect(getComputedStyle(languageFlag).width).toBe('32px');
    expect(getComputedStyle(languageFlag).height).toBe('20px');
  });

  it('falls back to the user name when there is no employee name', () => {
    vi.mocked(AuthProvider.useAuth).mockReturnValue({
      token: 'fake-token',
      user: { id: 1, name: 'Admin', email: 'admin@example.com' },
      login: vi.fn(async () => {}),
      logout: vi.fn(),
      isAuthenticated: true,
      status: 'authenticated',
      isLoading: false,
    });

    renderWithProviders(<Navbar />);

    expect(screen.getByText('Admin')).toBeInTheDocument();
  });
});
