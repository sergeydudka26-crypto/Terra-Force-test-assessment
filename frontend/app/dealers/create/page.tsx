'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { DealersAPI } from '@/src/api/Dealers';
import { ManufacturersAPI } from '@/src/api/Manufacturers';
import { DealerInput } from '@/src/types/Dealer';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { FormMultiSelectField } from '@/src/components/Form/FormMultiSelectField';
import { Container } from '@mui/material';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import PageHeader from '@/src/components/Layout/PageHeader';
import Button from '@/src/components/Buttons/Button';
import Loading from '@/src/components/Loading/Loading';

export default function DealerCreatePage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const t = useTranslations('frontend');
  const { showSnackbar } = useSnackbar();

  const { data: manufacturersData, isLoading: manufacturerLoading } = useQuery({
    queryKey: ['manufacturers'],
    queryFn: () => ManufacturersAPI.list({ limit: 100 }),
  });

  const { control, handleSubmit } = useForm<DealerInput>({
    defaultValues: {
      name: '',
      city: '',
      country: '',
      employees_count: 0,
      manufacturer_id: [],
    },
  });

  const mutation = useMutation({
    mutationFn: (values: DealerInput) => DealersAPI.create(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dealers'] });
      showSnackbar(t('toast.created'), 'success');
      router.push('/dealers');
    },
    onError: () => {
      showSnackbar(t('error.server_error'), 'error');
    },
  });

  if (manufacturerLoading) {
    return <Loading />;
  }

  return (
    <Container maxWidth="sm" className="mt-4">
      <PageHeader title={t('dealers.page.create')} />
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
        <FormTextField name="name" control={control} label={t('dealers.fields.name')} required />
        <FormTextField name="city" control={control} label={t('dealers.fields.city')} required />
        <FormTextField
          name="country"
          control={control}
          label={t('dealers.fields.country')}
          required
        />

        <FormMultiSelectField
          name="manufacturer_id"
          control={control}
          label={t('dealers.fields.manufacturers')}
          options={manufacturersData?.data.map((m) => ({ label: m.name, value: m.id })) ?? []}
          required
        />

        <Button variant="create" />
      </form>
    </Container>
  );
}
