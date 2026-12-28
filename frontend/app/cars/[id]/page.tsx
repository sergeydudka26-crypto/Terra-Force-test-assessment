'use client';

import { Suspense } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRouter, useParams } from 'next/navigation';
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
  carTrimList,
  driveTypeList,
  fuelTypeList,
  transmissionList,
} from '@/src/types/enums';
import Loading from '@/src/components/Loading/Loading';

export default function CarsEditPage() {
  return (
    <Suspense fallback={<Loading />}>
      <CarsEditForm />
    </Suspense>
  );
}

function CarsEditForm() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();
  const t = useTranslations('frontend');
  const statusT = useTranslations('enum');
  const { showSnackbar } = useSnackbar();
  const id = Number(params.id);

  const { data: car, isLoading: isCarLoading } = useQuery({
    queryKey: ['cars', id],
    queryFn: () => CarsAPI.get(id),
  });

  const { data: manufacturersData, isLoading: isManufacturersLoading } = useQuery({
    queryKey: ['manufacturers'],
    queryFn: () => ManufacturersAPI.list({ limit: 100 }),
  });

  const { data: dealersData, isLoading: isDealersLoading } = useQuery({
    queryKey: ['dealers'],
    queryFn: () => DealersAPI.list({ limit: 100 }),
  });

  const { control, handleSubmit } = useForm<CarInput>({
    values: car
      ? {
          manufacturer_id: car.manufacturer?.id ?? '',
          dealer_id: car.dealer?.id ?? '',
          model: car.model,
          color: car.color,
          vin: car.vin,
          engine_volume: car.engine_volume,
          status: car.status,
          transmission: car.transmission,
          drive_type: car.drive_type,
          fuel_type: car.fuel_type,
          body_type: car.body_type,
          trim_level: car.trim_level,
          condition: car.condition,
          year: car.year,
          price: car.price,
        }
      : undefined,
  });

  const mutation = useMutation({
    mutationFn: (values: CarInput) => CarsAPI.update(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
      showSnackbar(t('toast.updated'), 'success');
      router.back();
    },
    onError: () => {
      showSnackbar(t('error.server_error'), 'error');
    },
  });

  if (isCarLoading) {
    return <Loading />;
  }

  return (
    <Container maxWidth="sm" className="mt-4">
      <PageHeader title={t('cars.page.edit', { id })} />
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
        <FormTextField name="model" control={control} label={t('cars.fields.model')} required />
        <FormTextField name="color" control={control} label={t('cars.fields.color')} required />
        <FormTextField name="vin" control={control} label={t('cars.fields.VIN')} required />

        <FormSelectField
          name="status"
          control={control}
          label={t('cars.fields.status')}
          options={[
            { value: 'in_transit', label: statusT('car_status.in_transit') },
            { value: 'in_stock', label: statusT('car_status.in_stock') },
            { value: 'reserved', label: statusT('car_status.reserved') },
            { value: 'sold', label: statusT('car_status.sold') },
            { value: 'withdrawn', label: statusT('car_status.withdrawn') },
          ]}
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

        <Button variant="update" />
      </form>
    </Container>
  );
}
