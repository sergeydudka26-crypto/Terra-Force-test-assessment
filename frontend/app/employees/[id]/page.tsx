'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { EmployeesAPI } from '@/src/api/Employees';
import { EmployeeInput } from '@/src/types/Employee';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { FormSelectField } from '@/src/components/Form/FormSelectField';
import { DealersAPI } from '@/src/api/Dealers';
import { Box, Button, Typography, Container, CircularProgress } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useEffect } from 'react';
import { useSnackbar } from '@/src/providers/SnackbarProvider';

export default function EmployeeEditPage() {
  const router = useRouter();
  const params = useParams();
  const id = Number(params.id);
  const queryClient = useQueryClient();
  const t = useTranslations('frontend');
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
      reset(data);
    }
  }, [data, reset]);

  const mutation = useMutation({
    mutationFn: (values: EmployeeInput) => EmployeesAPI.update(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
      showSnackbar(t('toast.saved'), 'success');
      router.push('/employees');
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
          Edit Employee
        </Typography>
      </Box>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
        <FormTextField name="first_name" control={control} label="First Name" required />
        <FormTextField name="last_name" control={control} label="Last Name" required />
        <FormTextField
          name="email"
          control={control}
          label="Email"
          required
          type="email"
          inputProps={{ readOnly: true }}
        />
        <FormTextField name="phone" control={control} label="Phone" />
        <FormTextField name="position" control={control} label="Position" required />
        <FormTextField name="department" control={control} label="Department" required />
        <FormTextField name="salary" control={control} label="Salary" type="number" />
        <FormTextField
          name="hire_date"
          control={control}
          label="Hire Date"
          type="date"
          InputLabelProps={{ shrink: true }}
        />
        <FormSelectField
          name="dealer_id"
          control={control}
          label="Dealer"
          options={dealersData?.data.map((d) => ({ label: d.name, value: d.id })) ?? []}
          required
        />

        <Button type="submit" variant="contained" className="mt-2 bg-brand rounded-[6px]">
          Update
        </Button>
      </form>
    </Container>
  );
}
