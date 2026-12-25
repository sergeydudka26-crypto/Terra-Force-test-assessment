import { Save } from '@mui/icons-material';
import { Button, ButtonBase, Link } from '@mui/material';
import { useTranslations } from 'next-intl';

export default function UpdateButton() {
  const t = useTranslations('button');
  return (
    <Button
      component={ButtonBase}
      type={'submit'}
      variant="contained"
      startIcon={<Save />}
      className="bg-accent rounded-md my-4!"
    >
      {t('update')}
    </Button>
  );
}
