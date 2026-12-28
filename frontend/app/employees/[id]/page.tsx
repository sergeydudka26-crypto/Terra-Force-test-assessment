'use client';

import { Suspense } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { EmployeesAPI } from '@/src/api/Employees';
import { EmployeeInput } from '@/src/types/Employee';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { FormSelectField } from '@/src/components/Form/FormSelectField';
import { DealersAPI } from '@/src/api/Dealers';
import { Container } from '@mui/material';
import PageHeader from '@/src/components/Layout/PageHeader';
import { useEffect } from 'react';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import Button from '@/src/components/Buttons/Button';
import { employeeStatusList } from '@/src/types/enums';
import Loading from '@/src/components/Loading/Loading';

export default function EmployeeEditPage() {
  return (
    <Suspense fallback={<Loading />}>
      <EmployeeEditForm />
    </Suspense>
  );
}

function EmployeeEditForm() {
  const router = useRouter();
  const params = useParams();
  const id = Number(params.id);
  const queryClient = useQueryClient();
  const t = useTranslations('frontend');
  const statusT = useTranslations('enum');
  const { showSnackbar } = useSnackbar();
  const { control, handleSubmit, reset } = useForm<EmployeeInput>();

  const { data: employeeData, isLoading: isEmployeeLoading } = useQuery({
    queryKey: ['employees', id],
    queryFn: () => EmployeesAPI.get(id),
  });

  const { data: dealersData, isLoading: isDealersLoading } = useQuery({
    queryKey: ['dealers'],
    queryFn: () => DealersAPI.list({ limit: 100 }),
  });

  const isLoading = isEmployeeLoading || isDealersLoading;
  const data = employeeData;

  useEffect(() => {
    if (data) {
      reset({ ...data, hire_date: data.hire_date.slice(0, 10) });
    }
  }, [data, reset]);

  const mutation = useMutation({
    mutationFn: (values: EmployeeInput) => EmployeesAPI.update(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
      showSnackbar(t('toast.updated'), 'success');
      router.push('/employees');
    },
    onError: () => {
      showSnackbar(t('error.server_error'), 'error');
    },
  });

  if (isLoading) return <Loading />;

  return (
    <Container maxWidth="sm" className="mt-4">
      <PageHeader title={t('employees.page.edit', { id })} />
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
        <FormTextField
          name="first_name"
          control={control}
          label={t('employees.fields.first_name')}
          required
        />

        <FormTextField
          name="last_name"
          control={control}
          label={t('employees.fields.last_name')}
          required
        />

        <FormTextField
          name="email"
          control={control}
          label={t('employees.fields.email')}
          required
          type="email"
          inputProps={{ readOnly: true }}
        />

        <FormSelectField
          name="status"
          control={control}
          label={t('employees.fields.status')}
          options={
            employeeStatusList.map((item) => ({ label: statusT(item.label), value: item.enum })) ??
            []
          }
        />

        <FormTextField name="phone" control={control} label={t('employees.fields.phone')} />

        <FormTextField
          name="position"
          control={control}
          label={t('employees.fields.position')}
          required
        />

        <FormTextField
          name="department"
          control={control}
          label={t('employees.fields.department')}
          required
        />

        <FormTextField
          name="salary"
          control={control}
          label={t('employees.fields.salary')}
          type="number"
        />

        <FormTextField
          name="hire_date"
          control={control}
          label={t('employees.fields.hire_date')}
          type="date"
          InputLabelProps={{ shrink: true }}
        />

        <FormSelectField
          name="dealer_id"
          control={control}
          label={t('employees.fields.dealer')}
          options={dealersData?.data.map((d) => ({ label: d.name, value: d.id })) ?? []}
          required
        />

        <Button variant="update" />
      </form>
    </Container>
  );
}
