import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import { useAuth } from './AuthProvider';
import { renderWithProviders } from '@/src/test/renderWithProviders';
import { server } from '@/src/test/server';

function AuthLoginHarness() {
  const { login, status, token } = useAuth();
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      await login('test@example.com', 'password');
    } catch {
      setError('Login failed');
    }
  };

  return (
    <>
      <p>{status}</p>
      <p>{token ? 'token-present' : 'token-cleared'}</p>
      {error && <p>{error}</p>}
      <button type="button" onClick={handleLogin}>
        Start login
      </button>
    </>
  );
}

describe('AuthProvider', () => {
  it('authenticates after the credentials and account requests succeed', async () => {
    const user = userEvent.setup();
    server.use(
      http.post('*/auth/login', () =>
        HttpResponse.json({
          data: { access_token: 'test-token', token_type: 'Bearer' },
        }),
      ),
      http.get('*/auth/me', () =>
        HttpResponse.json({
          data: { name: 'Test User', email: 'test@example.com' },
        }),
      ),
    );

    renderWithProviders(<AuthLoginHarness />);

    await user.click(screen.getByRole('button', { name: 'Start login' }));

    expect(await screen.findByText('authenticated')).toBeInTheDocument();
    expect(screen.getByText('token-present')).toBeInTheDocument();
    expect(localStorage.getItem('token')).toBe('test-token');
  });

  it('clears failed login state and returns the credentials error', async () => {
    const user = userEvent.setup();
    server.use(
      http.post('*/auth/login', () =>
        HttpResponse.json({ message: 'Invalid credentials' }, { status: 401 }),
      ),
    );

    renderWithProviders(<AuthLoginHarness />);

    await user.click(screen.getByRole('button', { name: 'Start login' }));

    expect(await screen.findByText('Login failed')).toBeInTheDocument();
    expect(screen.getByText('anonymous')).toBeInTheDocument();
    expect(screen.getByText('token-cleared')).toBeInTheDocument();
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('clears failed login state when the account request fails', async () => {
    const user = userEvent.setup();
    server.use(
      http.post('*/auth/login', () =>
        HttpResponse.json({
          data: { access_token: 'test-token', token_type: 'Bearer' },
        }),
      ),
      http.get('*/auth/me', () =>
        HttpResponse.json({ message: 'Account lookup failed' }, { status: 503 }),
      ),
    );

    renderWithProviders(<AuthLoginHarness />);

    await user.click(screen.getByRole('button', { name: 'Start login' }));

    expect(await screen.findByText('Login failed')).toBeInTheDocument();
    expect(screen.getByText('anonymous')).toBeInTheDocument();
    expect(screen.getByText('token-cleared')).toBeInTheDocument();
    expect(localStorage.getItem('token')).toBeNull();
  });
});
