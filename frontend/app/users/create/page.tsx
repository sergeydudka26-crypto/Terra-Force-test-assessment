'use client';

import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { useForm, useWatch } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { UsersAPI } from '@/src/api/Users';
import { EmployeesAPI } from '@/src/api/Employees';
import { UserInput } from '@/src/types/User';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { FormSelectField } from '@/src/components/Form/FormSelectField';
import { Box, Container } from '@mui/material';
import PageHeader from '@/src/components/Layout/PageHeader';
import Button from '@/src/components/Buttons/Button';
import { PasswordGenerator, PasswordStrength } from '@/src/components/Form/PasswordGenerator';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import Loading from '@/src/components/Loading/Loading';

type CreateUserFormValues = Omit<UserInput, 'employee_id'> & {
  employee_id: number | '';
  confirm_password: string;
};

export default function UserCreatePage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const t = useTranslations('frontend');
  const { showSnackbar } = useSnackbar();
  const { control, handleSubmit, setValue, getValues } = useForm<CreateUserFormValues>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirm_password: '',
      employee_id: '',
    },
  });
  const password = useWatch({ control, name: 'password' }) ?? '';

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
      showSnackbar(t('error.server_error'), 'error');
    },
  });

  if (isEmployeesLoading) return <Loading />;

  return (
    <Container maxWidth="sm" className="mt-4">
      <PageHeader title={t('users.page.create')} />
      <form
        onSubmit={handleSubmit((data) =>
          mutation.mutate({
            name: data.name,
            email: data.email,
            password: data.password,
            employee_id: data.employee_id === '' ? null : data.employee_id,
          }),
        )}
      >
        <FormTextField name="name" control={control} label={t('users.form.name')} required />
        <FormTextField
          name="email"
          control={control}
          label={t('users.form.email')}
          required
          type="email"
        />
        <Box className="relative">
          <FormTextField
            name="password"
            control={control}
            label={t('users.form.password')}
            required
            type="password"
          />
          <PasswordGenerator
            label={t('users.form.generate_password')}
            onGenerate={(generatedPassword) => {
              setValue('password', generatedPassword, { shouldDirty: true, shouldValidate: true });
              setValue('confirm_password', generatedPassword, {
                shouldDirty: true,
                shouldValidate: true,
              });
            }}
          />
        </Box>
        {password && (
          <PasswordStrength label={t('users.form.password_strength')} password={password} />
        )}
        <FormTextField
          name="confirm_password"
          control={control}
          label={t('users.form.confirm_password')}
          required
          type="password"
          rules={{
            required: true,
            validate: (value) =>
              value === getValues('password') || t('users.form.password_mismatch'),
          }}
        />
        <FormSelectField
          name="employee_id"
          control={control}
          label={t('users.form.employee')}
          options={[
            { label: t('users.form.no_employee'), value: '' },
            ...(employeesData?.data ?? []).map((e) => ({
              label: `${e.first_name} ${e.last_name}`,
              value: e.id,
            })),
          ]}
        />
        <Button variant="create" />
      </form>
    </Container>
  );
}
