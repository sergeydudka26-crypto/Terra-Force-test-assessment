'use client';

import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { useForm, Controller } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { UsersAPI } from '@/src/api/Users';
import { EmployeesAPI } from '@/src/api/Employees';
import { UserInput } from '@/src/types/User';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { FormSelectField } from '@/src/components/Form/FormSelectField';
import { Box, Button, Typography, Container, CircularProgress } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { PasswordGenerator, PasswordStrength } from '@/src/components/Form/PasswordGenerator';

export default function UserCreatePage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { control, handleSubmit, setValue, watch } = useForm<UserInput>();
  const password = watch('password');

  const { data: employeesData, isLoading: isEmployeesLoading } = useQuery({
    queryKey: ['employees'],
    queryFn: () => EmployeesAPI.list({ limit: 100 }),
  });

  const mutation = useMutation({
    mutationFn: (values: UserInput) => UsersAPI.create(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      router.push('/users');
    },
  });

  if (isEmployeesLoading) return <CircularProgress />;

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center' }}>
        <Button onClick={() => router.back()} sx={{ color: '#8A8F98', mr: 2 }}>
          <ArrowBackIcon />
        </Button>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Create User
        </Typography>
      </Box>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
        <FormTextField name="name" control={control} label="Name" required />
        <FormTextField name="email" control={control} label="Email" required type="email" />

        <Box sx={{ position: 'relative' }}>
          <FormTextField
            name="password"
            control={control}
            label="Password"
            required
            type="password"
          />
          <PasswordGenerator onGenerate={(p) => setValue('password', p)} />
        </Box>
        <PasswordStrength password={password || ''} />

        <FormTextField
          name="confirm_password"
          control={control}
          label="Confirm Password"
          required
          type="password"
        />

        <FormSelectField
          name="employee_id"
          control={control}
          label="Employee"
          options={
            employeesData?.data.map((e) => ({
              label: `${e.first_name} ${e.last_name}`,
              value: e.id,
            })) ?? []
          }
        />

        <Button
          type="submit"
          variant="contained"
          sx={{ mt: 2, backgroundColor: '#5E6AD2', borderRadius: '6px' }}
        >
          Create
        </Button>
      </form>
    </Container>
  );
}
