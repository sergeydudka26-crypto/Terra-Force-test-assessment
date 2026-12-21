'use client';

import * as React from 'react';
import { Dialog as MuiDialog, DialogProps as MuiDialogProps } from '@mui/material';

interface DialogProps extends Omit<MuiDialogProps, 'children'> {
  children: React.ReactNode;
}

const Dialog: React.FC<DialogProps> = ({ children, ...props }) => {
  return <MuiDialog {...props}>{children}</MuiDialog>;
};

export default Dialog;
