'use client';

import React from 'react';
import { Alert } from '@mui/material';

interface SnackbarProps {
  toasts: {
    id: string;
    message: string;
    severity: 'success' | 'error' | 'info';
  }[];
  onClose: (id: string) => void;
}

export default function Snackbar({ toasts, onClose }: SnackbarProps) {
  return (
    <div className="fixed bottom-0 right-0 m-4 z-[1400] flex flex-col gap-2">
      {toasts.map((toast) => (
        <Alert
          key={toast.id}
          severity={toast.severity}
          onClose={() => onClose(toast.id)}
          className="rounded-lg shadow-lg border border-white/20"
          role="alert"
        >
          {toast.message}
        </Alert>
      ))}
    </div>
  );
}
