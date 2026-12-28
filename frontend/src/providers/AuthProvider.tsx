'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { request } from '@/src/api/client';
import { API_CONFIG } from '@/src/config/api';
import type { User } from '@/src/types/User';

export type AuthStatus = 'loading' | 'authenticated' | 'anonymous';

interface AuthContextType {
  token: string | null;
  user: User | null;
  status: AuthStatus;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  token: null,
  user: null,
  status: 'loading',
  isLoading: true,
  login: async () => {},
  logout: () => {},
  isAuthenticated: false,
});

function readStoredUser(): User | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const raw = localStorage.getItem('user');
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  });
  const [user, setUser] = useState<User | null>(readStoredUser);
  const [status, setStatus] = useState<AuthStatus>(() => {
    if (typeof window !== 'undefined' && localStorage.getItem('token')) {
      return 'loading';
    }
    return 'anonymous';
  });
  const router = useRouter();

  useEffect(() => {
    const storedToken = localStorage.getItem('token');

    if (!storedToken) {
      return;
    }

    let cancelled = false;

    request<{ data: User }>(API_CONFIG.AUTH.ME)
      .then(({ data: fetchedUser }) => {
        if (cancelled) return;
        localStorage.setItem('user', JSON.stringify(fetchedUser));
        setUser(fetchedUser);
        setStatus('authenticated');
      })
      .catch(() => {
        if (cancelled) return;
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
        setStatus('anonymous');
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setStatus('loading');

    try {
      const { data: credentials } = await request<{
        data: { access_token: string };
      }>(API_CONFIG.AUTH.LOGIN, {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      localStorage.setItem('token', credentials.access_token);
      setToken(credentials.access_token);

      const { data: fetchedUser } = await request<{ data: User }>(API_CONFIG.AUTH.ME);
      localStorage.setItem('user', JSON.stringify(fetchedUser));
      setUser(fetchedUser);
      setStatus('authenticated');
    } catch (error) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setToken(null);
      setUser(null);
      setStatus('anonymous');
      throw error;
    }
  };

  const logout = () => {
    request(API_CONFIG.AUTH.LOGOUT, { method: 'POST' }).finally(() => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setToken(null);
      setUser(null);
      setStatus('anonymous');
      router.push('/login');
    });
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        status,
        isLoading: status === 'loading',
        login,
        logout,
        isAuthenticated: status === 'authenticated',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
