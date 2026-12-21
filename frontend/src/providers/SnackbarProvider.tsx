'use client';

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  ReactNode,
} from 'react';
import { Alert } from '@mui/material';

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
    toasts.forEach((toast) => {
      const timer = setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id));
      }, AUTO_CLOSE_MS[toast.severity]);
      return () => clearTimeout(timer);
    });
  }, [toasts]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <SnackbarContext.Provider value={{ showSnackbar, showError }}>
      {children}
      <div className="fixed bottom-0 right-0 m-4 z-[1400] flex flex-col gap-2">
        {toasts.map((toast) => (
          <Alert
            key={toast.id}
            severity={toast.severity}
            onClose={() => removeToast(toast.id)}
            className="rounded-[8px] shadow-lg border border-white/20"
            role="alert"
          >
            {toast.message}
          </Alert>
        ))}
      </div>
    </SnackbarContext.Provider>
  );
};

export const useSnackbar = () => {
  const context = useContext(SnackbarContext);
  if (!context) throw new Error('useSnackbar must be used within SnackbarProvider');
  return context;
};
