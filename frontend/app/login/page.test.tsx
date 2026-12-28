import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import LoginPage from './page';
import * as AuthProvider from '@/src/providers/AuthProvider';
import { renderWithProviders } from '@/src/test/renderWithProviders';
import { ApiError } from '@/src/api/client';
import { router } from '@/src/test/navigationMock';

vi.mock('@/src/providers/AuthProvider', async () => {
  const actual = await vi.importActual<typeof AuthProvider>('@/src/providers/AuthProvider');
  return {
    ...actual,
    useAuth: vi.fn(),
  };
});

describe('LoginPage', () => {
  const mockLogin = vi.fn(async (_email: string, _password: string) => {});

  beforeEach(() => {
    mockLogin.mockClear();
    router.replace.mockClear();
    vi.mocked(AuthProvider.useAuth).mockReturnValue({
      token: null,
      user: null,
      login: mockLogin,
      logout: vi.fn(),
      isAuthenticated: false,
      status: 'anonymous',
      isLoading: false,
    });
  });

  it('renders login form and handles login', async () => {
    const user = userEvent.setup();

    renderWithProviders(<LoginPage />);

    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
    const loginPanel = screen.getByRole('region', { name: 'Sign in' });
    expect(loginPanel).toHaveAttribute('data-theme-mode', 'system');
    expect(screen.getByRole('button', { name: 'Light theme' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Dark theme' }));
    expect(loginPanel).toHaveAttribute('data-theme-mode', 'dark');
    await user.click(screen.getByRole('button', { name: 'Light theme' }));
    expect(loginPanel).toHaveAttribute('data-theme-mode', 'light');

    await user.type(screen.getByRole('textbox', { name: 'Email Address' }), 'test@example.com');
    await user.type(screen.getByLabelText(/Password/), 'password');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('test@example.com', 'password');
    });
  });

  it('shows error message on failed login', async () => {
    const user = userEvent.setup();
    mockLogin.mockRejectedValueOnce(new ApiError(401, 'Login failed'));

    renderWithProviders(<LoginPage />);

    await user.type(screen.getByRole('textbox', { name: 'Email Address' }), 'test@example.com');
    await user.type(screen.getByLabelText(/Password/), 'password');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Login failed');
  });

  it('shows the translated fallback when login fails without an API error', async () => {
    const user = userEvent.setup();
    mockLogin.mockRejectedValueOnce(new Error('Network unavailable'));

    renderWithProviders(<LoginPage />);

    await user.type(screen.getByRole('textbox', { name: 'Email Address' }), 'test@example.com');
    await user.type(screen.getByLabelText(/Password/), 'password');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'We could not sign you in. Please try again.',
    );
  });

  it('redirects authenticated users from login to the home page', async () => {
    vi.mocked(AuthProvider.useAuth).mockReturnValue({
      token: 'fake-token',
      user: { id: 1, name: 'Test User', email: 'test@example.com' },
      login: mockLogin,
      logout: vi.fn(),
      isAuthenticated: true,
      status: 'authenticated',
      isLoading: false,
    });

    renderWithProviders(<LoginPage />);

    await waitFor(() => {
      expect(router.replace).toHaveBeenCalledWith('/');
    });
  });
});
