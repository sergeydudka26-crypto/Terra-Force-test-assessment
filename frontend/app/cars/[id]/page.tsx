'use client';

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
import { Box, Button, Typography, Container, CircularProgress } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useSnackbar } from '@/src/providers/SnackbarProvider';

export default function CarsEditPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();
  const t = useTranslations('frontend');
  const { showSnackbar } = useSnackbar();
  const id = Number(params.id);

  const { data: carResponse, isLoading: isCarLoading } = useQuery({
    queryKey: ['cars', id],
    queryFn: () => CarsAPI.get(id),
  });

  const car = carResponse;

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
      showSnackbar(t('error.save_failed'), 'error');
    },
  });

  if (isCarLoading || isManufacturersLoading || isDealersLoading) {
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
          Edit Car
        </Typography>
      </Box>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
        <FormTextField name="model" control={control} label="Model" required />
        <FormTextField name="color" control={control} label="Color" required />
        <FormTextField name="vin" control={control} label="VIN" required />
        <FormTextField name="year" control={control} label="Year" type="number" required />
        <FormTextField name="price" control={control} label="Price (USD)" type="number" required />

        <FormSelectField
          name="manufacturer_id"
          control={control}
          label="Manufacturer"
          options={manufacturersData?.data.map((m) => ({ label: m.name, value: m.id })) ?? []}
          required
        />

        <FormSelectField
          name="dealer_id"
          control={control}
          label="Dealer"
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
