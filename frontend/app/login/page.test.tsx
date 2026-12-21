import { screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import LoginPage from './page';
import * as AuthProvider from '@/src/providers/AuthProvider';
import { http, HttpResponse } from 'msw';
import { server } from '@/src/test/server';
import { renderWithProviders } from '@/src/test/renderWithProviders';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
}));

vi.mock('@/src/providers/AuthProvider', async () => {
  const actual = await vi.importActual<typeof AuthProvider>('@/src/providers/AuthProvider');
  return {
    ...actual,
    useAuth: vi.fn(),
  };
});

describe('LoginPage', () => {
  const mockLogin = vi.fn();

  beforeEach(() => {
    vi.mocked(AuthProvider.useAuth).mockReturnValue({
      token: null,
      user: null,
      login: mockLogin,
      logout: vi.fn(),
      isAuthenticated: false,
    });
  });

  it('renders login form and handles login', async () => {
    server.use(
      http.post('*/auth/login', () => {
        return HttpResponse.json({ access_token: 'fake-token' });
      }),
    );

    renderWithProviders(<LoginPage />);

    expect(screen.getByRole('heading', { name: /sign in/i })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'test@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password' } });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('fake-token');
    });
  });

  it('shows error message on failed login', async () => {
    server.use(
      http.post('*/auth/login', () => {
        return HttpResponse.json({ message: 'Login failed' }, { status: 401 });
      }),
    );

    renderWithProviders(<LoginPage />);

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'test@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password' } });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText(/login failed/i)).toBeInTheDocument();
    });
  });
});
