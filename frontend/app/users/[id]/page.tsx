'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { UsersAPI } from '@/src/api/Users';
import { UserInput } from '@/src/types/User';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { Button, Box, Container } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useEffect } from 'react';
import PageHeader from '@/src/components/PageHeader';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import Loading from '@/src/components/Loading/Loading';

export default function UserEditPage() {
  const router = useRouter();
  const params = useParams();
  const id = Number(params.id);
  const queryClient = useQueryClient();
  const t = useTranslations('frontend');
  const { showSnackbar } = useSnackbar();
  const { control, handleSubmit, reset } = useForm<UserInput>();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['users', id],
    queryFn: () => UsersAPI.get(id),
  });

  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data, reset]);

  useEffect(() => {
    if (isError) {
      showSnackbar(t('error.save_failed'), 'error');
    }
  }, [isError, t, showSnackbar]);

  const mutation = useMutation({
    mutationFn: (values: UserInput) => UsersAPI.update(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      showSnackbar(t('toast.updated'), 'success');
      router.push('/users');
    },
    onError: () => {
      showSnackbar(t('error.save_failed'), 'error');
    },
  });

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return (
      <Container maxWidth="sm" className="mt-4">
        <Box className="mb-4 text-red-500">{t('error.save_failed')}</Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" className="mt-4">
      <Box className="mb-4 flex items-center">
        <Button onClick={() => router.back()} className="text-fg-muted mr-2">
          <ArrowBackIcon />
        </Button>
        <PageHeader title={t('frontend.users.page.update', { id })} />
      </Box>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
        <FormTextField
          name="name"
          control={control}
          label={t('frontend.users.form.name')}
          required
        />
        <FormTextField
          name="email"
          control={control}
          label={t('frontend.users.form.email')}
          required
          type="email"
          inputProps={{ readOnly: true }}
        />
        <FormTextField
          name="password"
          control={control}
          label={t('frontend.users.form.new_password')}
          type="password"
        />

        <Button type="submit" variant="contained" className="mt-2 bg-accent rounded-[6px]">
          Update
        </Button>
      </form>
    </Container>
  );
}
