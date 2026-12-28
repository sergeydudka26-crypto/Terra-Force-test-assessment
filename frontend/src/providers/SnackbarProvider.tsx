'use client';

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  ReactNode,
} from 'react';
import Snackbar from '@/src/components/Snackbar/Snackbar';

export type Severity = 'success' | 'error' | 'info';

interface ToastItem {
  id: string;
  message: string;
  severity: Severity;
}

interface SnackbarContextType {
  showSnackbar: (message: string, severity?: Severity) => void;
  showError: (err: unknown, fallback?: string) => void;
}

const SnackbarContext = createContext<SnackbarContextType | undefined>(undefined);

const MAX_TOASTS = 5;
const AUTO_CLOSE_MS = {
  error: 10000,
  success: 6000,
  info: 6000,
};

export const SnackbarProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showSnackbar = useCallback((message: string, severity: Severity = 'error') => {
    setToasts((prev) => {
      const next = [...prev, { id: crypto.randomUUID(), message, severity }];
      return next.slice(-MAX_TOASTS);
    });
  }, []);

  const showError = useCallback(
    (err: unknown, fallback?: string) => {
      let message = fallback ?? 'An error occurred.';
      if (err instanceof Error) {
        message = err.message;
      } else if (typeof err === 'string') {
        message = err;
      }
      showSnackbar(message, 'error');
    },
    [showSnackbar],
  );

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    toasts.forEach((toast) => {
      const timer = setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id));
      }, AUTO_CLOSE_MS[toast.severity]);
      timers.push(timer);
    });
    return () => timers.forEach((timer) => clearTimeout(timer));
  }, [toasts]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <SnackbarContext.Provider value={{ showSnackbar, showError }}>
      {children}
      <Snackbar toasts={toasts} onClose={removeToast} />
    </SnackbarContext.Provider>
  );
};

export const useSnackbar = () => {
  const context = useContext(SnackbarContext);
  if (!context) throw new Error('useSnackbar must be used within SnackbarProvider');
  return context;
};
