import { Add } from '@mui/icons-material';
import { Button } from '@mui/material';
import NextLink from 'next/link';
import { useTranslations } from 'next-intl';

export default function CreateButton({ href }: { href?: string }) {
  const t = useTranslations('button');

  return (
    <Button
      component={href ? NextLink : 'button'}
      type={href ? undefined : 'submit'}
      href={href}
      variant="contained"
      startIcon={<Add />}
      className="bg-accent rounded-md my-4!"
    >
      {t('create')}
    </Button>
  );
}
