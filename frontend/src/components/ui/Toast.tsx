'use client';

import React from 'react';
import { Alert, AlertProps } from '@mui/material';

interface ToastProps {
  message: string;
  severity: AlertProps['severity'];
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, severity, onClose }) => {
  return (
    <div className="fixed bottom-0 right-0 m-4 z-[1400]">
      <Alert
        severity={severity}
        onClose={onClose}
        className="rounded-[8px] shadow-lg border border-white/20"
        role="alert"
      >
        {message}
      </Alert>
    </div>
  );
};
