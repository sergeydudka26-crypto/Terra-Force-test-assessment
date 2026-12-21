'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { UsersAPI } from '@/src/api/Users';
import { UserInput } from '@/src/types/User';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { Box, Button, Typography, Container, CircularProgress } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useEffect } from 'react';
import { useSnackbar } from '@/src/providers/SnackbarProvider';

export default function UserEditPage() {
  const router = useRouter();
  const params = useParams();
  const id = Number(params.id);
  const queryClient = useQueryClient();
  const t = useTranslations('frontend');
  const { showSnackbar } = useSnackbar();
  const { control, handleSubmit, reset } = useForm<UserInput>();

  const { data, isLoading } = useQuery({
    queryKey: ['users', id],
    queryFn: () => UsersAPI.get(id),
  });

  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data, reset]);

  const mutation = useMutation({
    mutationFn: (values: UserInput) => UsersAPI.update(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      showSnackbar(t('toast.saved'), 'success');
      router.push('/users');
    },
    onError: () => {
      showSnackbar(t('error.save_failed'), 'error');
    },
  });

  if (isLoading)
    return (
      <Box className="flex justify-center p-4">
        <CircularProgress />
      </Box>
    );

  return (
    <Container maxWidth="sm" className="mt-4">
      <Box className="mb-4 flex items-center">
        <Button onClick={() => router.back()} className="text-[#8A8F98] mr-2">
          <ArrowBackIcon />
        </Button>
        <Typography variant="h5" className="font-semibold">
          Edit User
        </Typography>
      </Box>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
        <FormTextField name="name" control={control} label="Name" required />
        <FormTextField
          name="email"
          control={control}
          label="Email"
          required
          type="email"
          inputProps={{ readOnly: true }}
        />
        <FormTextField name="password" control={control} label="New Password" type="password" />

        <Button type="submit" variant="contained" className="mt-2 bg-brand rounded-[6px]">
          Update
        </Button>
      </form>
    </Container>
  );
}
