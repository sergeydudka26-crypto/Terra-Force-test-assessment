'use client';

import { IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useTranslations } from 'next-intl';

export const EditIconButton = ({ onClick }: { onClick: () => void }) => {
  const t = useTranslations('button');
  return (
    <IconButton
      onClick={onClick}
      color="primary"
      size="small"
      title={t('edit')}
      aria-label={t('edit')}
    >
      <EditIcon fontSize="small" />
    </IconButton>
  );
};

export const DeleteIconButton = ({ onClick }: { onClick: () => void }) => {
  const t = useTranslations('button');
  return (
    <IconButton
      onClick={onClick}
      color="error"
      size="small"
      title={t('delete')}
      aria-label={t('delete')}
    >
      <DeleteIcon fontSize="small" />
    </IconButton>
  );
};
