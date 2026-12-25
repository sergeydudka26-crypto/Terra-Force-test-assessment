'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { request } from '@/src/api/client';
import { API_CONFIG } from '@/src/config/api';

interface User {
  name: string;
  email: string;
}

export type AuthStatus = 'loading' | 'authenticated' | 'anonymous';

interface AuthContextType {
  token: string | null;
  user: User | null;
  status: AuthStatus;
  isLoading: boolean;
  login: (token: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  token: null,
  user: null,
  status: 'loading',
  isLoading: true,
  login: () => {},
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

    request<User>(API_CONFIG.AUTH.ME)
      .then((fetchedUser) => {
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

  const login = (newToken: string) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setStatus('loading');

    request<User>(API_CONFIG.AUTH.ME)
      .then((fetchedUser) => {
        localStorage.setItem('user', JSON.stringify(fetchedUser));
        setUser(fetchedUser);
        setStatus('authenticated');
        router.push('/');
      })
      .catch(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
        setStatus('anonymous');
      });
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
