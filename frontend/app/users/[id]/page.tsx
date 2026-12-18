'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRouter, useParams } from 'next/navigation';
import { UsersAPI } from '@/src/api/Users';
import { UserInput } from '@/src/types/User';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { Box, Button, Typography, Container, CircularProgress } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useEffect } from 'react';

export default function UserEditPage() {
  const router = useRouter();
  const params = useParams();
  const id = Number(params.id);
  const queryClient = useQueryClient();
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
      router.push('/users');
    },
  });

  if (isLoading)
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center' }}>
        <Button onClick={() => router.back()} sx={{ color: '#8A8F98', mr: 2 }}>
          <ArrowBackIcon />
        </Button>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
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

        <Button
          type="submit"
          variant="contained"
          sx={{ mt: 2, backgroundColor: '#5E6AD2', borderRadius: '6px' }}
        >
          Update
        </Button>
      </form>
    </Container>
  );
}
