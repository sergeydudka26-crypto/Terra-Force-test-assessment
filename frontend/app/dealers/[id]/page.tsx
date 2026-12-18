'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRouter, useParams } from 'next/navigation';
import { DealersAPI } from '@/src/api/Dealers';
import { ManufacturersAPI } from '@/src/api/Manufacturers';
import { DealerInput } from '@/src/types/Dealer';
import { FormTextField } from '@/src/components/Form/FormTextField';
import { FormMultiSelectField } from '@/src/components/Form/FormMultiSelectField';
import { Box, Button, Typography, Container, CircularProgress } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function DealersEditPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = Number(params.id);

  const { data: dealer, isLoading: isDealerLoading } = useQuery({
    queryKey: ['dealers', id],
    queryFn: () => DealersAPI.get(id),
  });

  const { data: manufacturersData, isLoading: manufacturerLoading } = useQuery({
    queryKey: ['manufacturers'],
    queryFn: () => ManufacturersAPI.list({ limit: 100 }),
  });

  const { control, handleSubmit } = useForm<DealerInput>({
    values: dealer
      ? {
          ...dealer,
          manufacturer_id: dealer.manufacturers.map((m) => String(m.id)),
        }
      : undefined,
  });

  const mutation = useMutation({
    mutationFn: (values: DealerInput) => DealersAPI.update(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dealers'] });
      router.back();
    },
  });

  if (isDealerLoading || manufacturerLoading) {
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
          Edit Dealer
        </Typography>
      </Box>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
        <FormTextField name="name" control={control} label="Name" required />
        <FormTextField name="city" control={control} label="City" required />
        <FormTextField name="country" control={control} label="Country" required />

        <FormMultiSelectField
          name="manufacturer_id"
          control={control}
          label="Manufacturers"
          options={manufacturersData?.data.map((m) => ({ label: m.name, value: m.id })) ?? []}
          required
        />

        <Button
          type="submit"
          variant="contained"
          className="mt-2 bg-[#5E6AD2] rounded-[6px]"
        >
          Save
        </Button>
      </form>
    </Container>
  );
}
