'use client';

import { Suspense } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ManufacturersAPI } from '@/src/api/Manufacturers';
import { DealersAPI } from '@/src/api/Dealers';
import { ManufacturerInput } from '@/src/types/Manufacturer';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { FormMultiSelectField } from '@/src/components/Form/FormMultiSelectField';
import { Container } from '@mui/material';
import PageHeader from '@/src/components/Layout/PageHeader';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import Button from '@/src/components/Buttons/Button';
import Loading from '@/src/components/Loading/Loading';

export default function ManufacturersEditPage() {
  return (
    <Suspense fallback={<Loading />}>
      <ManufacturersEditForm />
    </Suspense>
  );
}

function ManufacturersEditForm() {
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
      showSnackbar(t('toast.updated'), 'success');
      router.back();
    },
    onError: () => {
      showSnackbar(t('error.server_error'), 'error');
    },
  });

  if (isManufacturerLoading || dealersLoading) {
    return <Loading />;
  }

  return (
    <Container maxWidth="sm" className="mt-4">
      <PageHeader title={t('manufacturers.page.edit', { id })} />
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
          required
        />

        <Button variant="update" />
      </form>
    </Container>
  );
}
