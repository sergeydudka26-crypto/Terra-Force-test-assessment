'use client';

import { Suspense } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm, useWatch } from 'react-hook-form';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { UsersAPI } from '@/src/api/Users';
import { EmployeesAPI } from '@/src/api/Employees';
import { UserInput } from '@/src/types/User';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { Box, Container } from '@mui/material';
import { useEffect } from 'react';
import PageHeader from '@/src/components/Layout/PageHeader';
import Button from '@/src/components/Buttons/Button';
import IconButton from '@/src/components/IconButtons/IconButton';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import Loading from '@/src/components/Loading/Loading';
import { FormSelectField } from '@/src/components/Form/FormSelectField';
import { PasswordGenerator, PasswordStrength } from '@/src/components/Form/PasswordGenerator';

type EditUserFormValues = Omit<UserInput, 'employee_id'> & {
  employee_id: number | '';
  confirm_password: string;
};

export default function UserEditPage() {
  return (
    <Suspense fallback={<Loading />}>
      <UserEditForm />
    </Suspense>
  );
}

function UserEditForm() {
  const router = useRouter();
  const params = useParams();
  const id = Number(params.id);
  const queryClient = useQueryClient();
  const t = useTranslations('frontend');
  const { showSnackbar } = useSnackbar();
  const { control, handleSubmit, reset, setValue, getValues } = useForm<EditUserFormValues>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirm_password: '',
      employee_id: '',
    },
  });
  const password = useWatch({ control, name: 'password' }) ?? '';

  const { data, isLoading, isError } = useQuery({
    queryKey: ['users', id],
    queryFn: () => UsersAPI.get(id),
  });

  const {
    data: employeesData,
    isLoading: isEmployeesLoading,
    isError: isEmployeesError,
  } = useQuery({
    queryKey: ['employees'],
    queryFn: () => EmployeesAPI.list({ limit: 100 }),
  });

  useEffect(() => {
    if (data) {
      reset({
        name: data.name,
        email: data.email,
        password: '',
        confirm_password: '',
        employee_id: data.employee_id ?? '',
      });
    }
  }, [data, reset]);

  const hasQueryError = isError || isEmployeesError;

  useEffect(() => {
    if (hasQueryError) {
      showSnackbar(t('error.server_error'), 'error');
    }
  }, [hasQueryError, t, showSnackbar]);

  const mutation = useMutation({
    mutationFn: (values: UserInput) => UsersAPI.update(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      showSnackbar(t('toast.updated'), 'success');
      router.push('/users');
    },
    onError: () => {
      showSnackbar(t('error.server_error'), 'error');
    },
  });

  if (isLoading || isEmployeesLoading) {
    return <Loading />;
  }

  if (hasQueryError) {
    return (
      <Container maxWidth="sm" className="mt-4">
        <Box className="mb-4 text-red-500">{t('error.server_error')}</Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" className="mt-4">
      <Box className="mb-4 flex items-center">
        <IconButton variant="back" onClick={() => router.back()} />
        <PageHeader title={t('users.page.update', { id })} />
      </Box>
      <form
        onSubmit={handleSubmit((formData) =>
          mutation.mutate({
            name: formData.name,
            email: formData.email,
            employee_id: formData.employee_id === '' ? null : formData.employee_id,
            ...(formData.password ? { password: formData.password } : {}),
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
          inputProps={{ readOnly: true }}
        />
        <Box className="relative">
          <FormTextField
            name="password"
            control={control}
            label={t('users.form.new_password')}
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
          type="password"
          rules={{
            validate: (value) =>
              (!value && !getValues('password')) ||
              value === getValues('password') ||
              t('users.form.password_mismatch'),
          }}
        />
        <FormSelectField
          name="employee_id"
          control={control}
          label={t('users.form.employee')}
          options={[
            { label: t('users.form.no_employee'), value: '' },
            ...(employeesData?.data ?? []).map((employee) => ({
              label: `${employee.first_name} ${employee.last_name}`,
              value: employee.id,
            })),
          ]}
        />

        <Button variant="update" />
      </form>
    </Container>
  );
}
