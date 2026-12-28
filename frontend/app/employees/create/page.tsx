'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { EmployeesAPI } from '@/src/api/Employees';
import { EmployeeInput } from '@/src/types/Employee';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { Container } from '@mui/material';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import PageHeader from '@/src/components/Layout/PageHeader';
import Button from '@/src/components/Buttons/Button';
import { DealersAPI } from '@/src/api/Dealers';
import { FormSelectField } from '@/src/components/Form/FormSelectField';
import { employeeStatusList } from '@/src/types/enums';
import Loading from '@/src/components/Loading/Loading';

export default function EmployeeCreatePage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const t = useTranslations('frontend');
  const statusT = useTranslations('enum');
  const { showSnackbar } = useSnackbar();
  const { control, handleSubmit } = useForm<EmployeeInput>();

  const { data: dealersData, isLoading: isDealersLoading } = useQuery({
    queryKey: ['dealers'],
    queryFn: () => DealersAPI.list({ limit: 100 }),
  });

  const mutation = useMutation({
    mutationFn: (values: EmployeeInput) => EmployeesAPI.create(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
      showSnackbar(t('toast.created'), 'success');
      router.push('/employees');
    },
    onError: () => {
      showSnackbar(t('error.server_error'), 'error');
    },
  });

  if (isDealersLoading) return <Loading />;

  return (
    <Container maxWidth="sm" className="mt-4">
      <PageHeader title={t('employees.page.create')} />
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

        <Button variant="create" />
      </form>
    </Container>
  );
}
