'use client';

import React from 'react';
import { Dialog as MuiDialog, DialogProps as MuiDialogProps } from '@mui/material';

interface DialogProps extends Omit<MuiDialogProps, 'children'> {
  children: React.ReactNode;
}

export default function Dialog({ children, ...props }: DialogProps) {
  return <MuiDialog {...props}>{children}</MuiDialog>;
}
