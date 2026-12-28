'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { CarsAPI } from '@/src/api/Cars';
import { DealersAPI } from '@/src/api/Dealers';
import { ManufacturersAPI } from '@/src/api/Manufacturers';
import { CarInput } from '@/src/types/Car';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { FormSelectField } from '@/src/components/Form/FormSelectField';
import { Container } from '@mui/material';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import PageHeader from '@/src/components/Layout/PageHeader';
import Button from '@/src/components/Buttons/Button';
import {
  bodyTypeList,
  carConditionList,
  carStatusList,
  carTrimList,
  driveTypeList,
  fuelTypeList,
  transmissionList,
} from '@/src/types/enums';

export default function CarsCreatePage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const t = useTranslations('frontend');
  const statusT = useTranslations('enum');
  const { showSnackbar } = useSnackbar();

  const { data: manufacturersData, isLoading: isManufacturersLoading } = useQuery({
    queryKey: ['manufacturers'],
    queryFn: () => ManufacturersAPI.list({ limit: 100 }),
  });

  const { data: dealersData, isLoading: isDealersLoading } = useQuery({
    queryKey: ['dealers'],
    queryFn: () => DealersAPI.list({ limit: 100 }),
  });

  const { control, handleSubmit } = useForm<CarInput>();

  const mutation = useMutation({
    mutationFn: (values: CarInput) => CarsAPI.create(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
      showSnackbar(t('toast.created'), 'success');
      router.push('/cars');
    },
    onError: () => {
      showSnackbar(t('error.server_error'), 'error');
    },
  });

  return (
    <Container maxWidth="sm" className="mt-4">
      <PageHeader title={t('cars.page.create')} />
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
        <FormTextField name="model" control={control} label={t('cars.fields.model')} required />
        <FormTextField name="color" control={control} label={t('cars.fields.color')} required />
        <FormTextField name="vin" control={control} label={t('cars.fields.VIN')} required />

        <FormSelectField
          name="status"
          control={control}
          label={t('cars.fields.status')}
          options={carStatusList.map((item) => ({ value: item.enum, label: statusT(item.label) }))}
          required
        />

        <FormSelectField
          name="body_type"
          control={control}
          label={t('cars.fields.body_type')}
          options={bodyTypeList.map((item) => ({ value: item.enum, label: statusT(item.label) }))}
          required
        />

        <FormSelectField
          name="condition"
          control={control}
          label={t('cars.fields.condition')}
          options={carConditionList.map((item) => ({
            value: item.enum,
            label: statusT(item.label),
          }))}
          required
        />

        <FormSelectField
          name="drive_type"
          control={control}
          label={t('cars.fields.drive_type')}
          options={driveTypeList.map((item) => ({
            value: item.enum,
            label: statusT(item.label),
          }))}
          required
        />

        <FormTextField
          name="engine_volume"
          control={control}
          label={t('cars.fields.engine_volume')}
          type="number"
        />

        <FormSelectField
          name="fuel_type"
          control={control}
          label={t('cars.fields.fuel_type')}
          options={fuelTypeList.map((item) => ({
            value: item.enum,
            label: statusT(item.label),
          }))}
          required
        />

        <FormSelectField
          name="transmission"
          control={control}
          label={t('cars.fields.transmission')}
          options={transmissionList.map((item) => ({
            value: item.enum,
            label: statusT(item.label),
          }))}
          required
        />

        <FormSelectField
          name="trim_level"
          control={control}
          label={t('cars.fields.trim_level')}
          options={carTrimList.map((item) => ({
            value: item.enum,
            label: statusT(item.label),
          }))}
          required
        />

        <FormTextField
          name="year"
          control={control}
          label={t('cars.fields.year')}
          type="number"
          required
        />

        <FormTextField
          name="price"
          control={control}
          label={t('cars.fields.price')}
          type="number"
          required
        />

        <FormSelectField
          name="manufacturer_id"
          control={control}
          label={t('cars.fields.manufacturer')}
          options={manufacturersData?.data.map((m) => ({ label: m.name, value: m.id })) ?? []}
          disabled={isManufacturersLoading}
          required
        />

        <FormSelectField
          name="dealer_id"
          control={control}
          label={t('cars.fields.dealer')}
          options={dealersData?.data.map((d) => ({ label: d.name, value: d.id })) ?? []}
          disabled={isDealersLoading}
          required
        />

        <Button variant="create" />
      </form>
    </Container>
  );
}
