'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { EmployeesAPI } from '@/src/api/Employees';
import { EmployeeInput } from '@/src/types/Employee';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { Box, Button, Typography, Container } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useSnackbar } from '@/src/providers/SnackbarProvider';

export default function EmployeeCreatePage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const t = useTranslations('frontend');
  const { showSnackbar } = useSnackbar();
  const { control, handleSubmit } = useForm<EmployeeInput>();

  const mutation = useMutation({
    mutationFn: (values: EmployeeInput) => EmployeesAPI.create(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
      showSnackbar(t('toast.created'), 'success');
      router.push('/employees');
    },
    onError: () => {
      showSnackbar(t('error.save_failed'), 'error');
    },
  });

  return (
    <Container maxWidth="sm" className="mt-4">
      <Box className="mb-4 flex items-center">
        <Button onClick={() => router.back()} className="text-[#8A8F98] mr-2">
          <ArrowBackIcon />
        </Button>
        <Typography variant="h5" className="font-semibold">
          Create Employee
        </Typography>
      </Box>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
        <FormTextField name="first_name" control={control} label="First Name" required />
        <FormTextField name="last_name" control={control} label="Last Name" required />
        <FormTextField name="email" control={control} label="Email" required type="email" />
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

        <Button type="submit" variant="contained" className="mt-2 bg-brand rounded-[6px]">
          Create
        </Button>
      </form>
    </Container>
  );
}
