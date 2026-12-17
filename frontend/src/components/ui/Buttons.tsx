import { Button, IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Link from 'next/link';
import React from 'react';

export const CreateButton = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Button
    component={Link}
    href={href}
    variant="contained"
    startIcon={<AddIcon />}
    sx={{ backgroundColor: 'primary.main', borderRadius: '6px' }}
  >
    {children}
  </Button>
);

export const EditIconButton = ({ onClick }: { onClick: () => void }) => (
  <IconButton
    onClick={onClick}
    color="primary"
    size="small"
    sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '6px' }}
  >
    <EditIcon fontSize="small" />
  </IconButton>
);

export const DeleteIconButton = ({ onClick }: { onClick: () => void }) => (
  <IconButton
    onClick={onClick}
    color="error"
    size="small"
    sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '6px' }}
  >
    <DeleteIcon fontSize="small" />
  </IconButton>
);
