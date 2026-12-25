'use client';

import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { UsersAPI } from '@/src/api/Users';
import { EmployeesAPI } from '@/src/api/Employees';
import { UserInput } from '@/src/types/User';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { FormSelectField } from '@/src/components/Form/FormSelectField';
import { Button, Box, Container } from '@mui/material';
import PageHeader from '@/src/components/PageHeader';
import { PasswordGenerator, PasswordStrength } from '@/src/components/Form/PasswordGenerator';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import Loading from '@/src/components/Loading/Loading';

export default function UserCreatePage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const t = useTranslations('frontend');
  const { showSnackbar } = useSnackbar();
  const { control, handleSubmit, setValue, watch } = useForm<UserInput>();
  const password = watch('password') ?? '';

  const { data: employeesData, isLoading: isEmployeesLoading } = useQuery({
    queryKey: ['employees'],
    queryFn: () => EmployeesAPI.list({ limit: 100 }),
  });

  const mutation = useMutation({
    mutationFn: (values: UserInput) => UsersAPI.create(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      showSnackbar(t('toast.created'), 'success');
      router.push('/users');
    },
    onError: () => {
      showSnackbar(t('error.save_failed'), 'error');
    },
  });

  if (isEmployeesLoading) return <Loading />;

  return (
    <Container maxWidth="sm" className="mt-4">
      <PageHeader title={t('frontend.users.page.create')} />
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
        />
        <Box className="relative">
          <FormTextField
            name="password"
            control={control}
            label={t('frontend.users.form.password')}
            required
            type="password"
          />
          <PasswordGenerator onGenerate={(p) => setValue('password', p)} />
        </Box>
        <PasswordStrength password={password || ''} />
        <FormTextField
          name="confirm_password"
          control={control}
          label={t('frontend.users.form.confirm_password')}
          required
          type="password"
        />
        <FormSelectField
          name="employee_id"
          control={control}
          label={t('frontend.users.form.employee')}
          options={(employeesData?.data ?? []).map((e) => ({
            label: `${e.first_name} ${e.last_name}`,
            value: e.id,
          }))}
        />
        <Button type="submit" variant="contained" className="mt-2 bg-brand rounded-[6px]">
          {t('frontend.users.button.create')}
        </Button>
      </form>
    </Container>
  );
}
