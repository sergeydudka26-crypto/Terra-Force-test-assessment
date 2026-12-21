'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ManufacturersAPI } from '@/src/api/Manufacturers';
import { DealersAPI } from '@/src/api/Dealers';
import { ManufacturerInput } from '@/src/types/Manufacturer';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { FormMultiSelectField } from '@/src/components/Form/FormMultiSelectField';
import { Box, Button, Typography, Container, CircularProgress } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useSnackbar } from '@/src/providers/SnackbarProvider';

export default function ManufacturersEditPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = Number(params.id);
  const t = useTranslations('frontend');
  const { showSnackbar } = useSnackbar();

  const { data: manufacturer, isLoading: isManufacturerLoading } = useQuery({
    queryKey: ['manufacturers', id],
    queryFn: () => ManufacturersAPI.get(id),
  });

  const { data: dealersData, isLoading: dealersLoading } = useQuery({
    queryKey: ['dealers'],
    queryFn: () => DealersAPI.list({ limit: 100 }),
  });

  const { control, handleSubmit } = useForm<ManufacturerInput>({
    values: manufacturer
      ? {
          ...manufacturer,
          dealer_id: manufacturer.dealers.map((d) => String(d.id)),
        }
      : undefined,
  });

  const mutation = useMutation({
    mutationFn: (values: ManufacturerInput) => ManufacturersAPI.update(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['manufacturers'] });
      showSnackbar(t('toast.saved'), 'success');
      router.back();
    },
    onError: () => {
      showSnackbar(t('error.save_failed'), 'error');
    },
  });

  if (isManufacturerLoading || dealersLoading) {
    return (
      <Box className="flex justify-center p-4">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="sm" className="mt-4">
      <Box className="mb-4 flex items-center">
        <Button onClick={() => router.back()} className="text-[#8A8F98] mr-2">
          <ArrowBackIcon />
        </Button>
        <Typography variant="h5" className="font-semibold">
          Edit Manufacturer
        </Typography>
      </Box>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
        <FormTextField name="name" control={control} label="Name" required />
        <FormTextField name="country" control={control} label="Country" required />

        <FormMultiSelectField
          name="dealer_id"
          control={control}
          label="Dealers"
          options={dealersData?.data.map((d) => ({ label: d.name, value: d.id })) ?? []}
          required
        />

        <Button type="submit" variant="contained" className="mt-2 bg-brand rounded-[6px]">
          Save
        </Button>
      </form>
    </Container>
  );
}
