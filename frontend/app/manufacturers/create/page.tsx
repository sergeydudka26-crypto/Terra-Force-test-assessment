'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ManufacturersAPI } from '@/src/api/Manufacturers';
import { DealersAPI } from '@/src/api/Dealers';
import { ManufacturerInput } from '@/src/types/Manufacturer';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { Container } from '@mui/material';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import PageHeader from '@/src/components/Layout/PageHeader';
import Button from '@/src/components/Buttons/Button';
import { FormMultiSelectField } from '@/src/components/Form/FormMultiSelectField';
import Loading from '@/src/components/Loading/Loading';

export default function ManufacturerCreatePage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const t = useTranslations('frontend');
  const { showSnackbar } = useSnackbar();
  const { control, handleSubmit } = useForm<ManufacturerInput>();

  const { data: dealersData, isLoading } = useQuery({
    queryKey: ['dealers'],
    queryFn: () => DealersAPI.list({ limit: 100 }),
  });

  const mutation = useMutation({
    mutationFn: (values: ManufacturerInput) => ManufacturersAPI.create(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['manufacturers'] });
      showSnackbar(t('toast.created'), 'success');
      router.push('/manufacturers');
    },
    onError: () => {
      showSnackbar(t('error.server_error'), 'error');
    },
  });

  if (isLoading) return <Loading />;

  return (
    <Container maxWidth="sm" className="mt-4">
      <PageHeader title={t('manufacturers.page.create')} />
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
        <FormTextField
          name="name"
          control={control}
          label={t('manufacturers.fields.name')}
          required
        />
        <FormTextField
          name="country"
          control={control}
          label={t('manufacturers.fields.country')}
          required
        />

        <FormMultiSelectField
          name="dealer_id"
          control={control}
          label={t('manufacturers.fields.dealers')}
          options={dealersData?.data.map((d) => ({ label: d.name, value: d.id })) ?? []}
        />

        <Button variant="create" />
      </form>
    </Container>
  );
}
