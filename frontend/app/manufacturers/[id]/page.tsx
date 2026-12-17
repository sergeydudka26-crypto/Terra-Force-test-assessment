"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useRouter, useParams } from "next/navigation";
import { ManufacturersAPI } from "@/src/api/Manufacturers";
import { DealersAPI } from "@/src/api/Dealers";
import { ManufacturerInput } from "@/src/types/Manufacturer";
import { FormTextField } from "@/src/components/Form/FormTextField";
import { FormMultiSelectField } from "@/src/components/Form/FormMultiSelectField";
import { Box, Button, Typography, Container, CircularProgress } from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function ManufacturersEditPage() {
    const params = useParams<{ id: string }>();
    const router = useRouter();
    const queryClient = useQueryClient();
    const id = Number(params.id);

    const { data: manufacturer, isLoading: isManufacturerLoading } = useQuery({
        queryKey: ["manufacturers", id],
        queryFn: () => ManufacturersAPI.get(id),
    });

    const { data: dealersData, isLoading: dealersLoading } = useQuery({
        queryKey: ["dealers"],
        queryFn: () => DealersAPI.list({ limit: 100 }),
    });

    const { control, handleSubmit } = useForm<ManufacturerInput>({
        values: manufacturer ? {
            ...manufacturer,
            dealer_id: manufacturer.dealers.map((d) => String(d.id)),
        } : undefined
    });

    const mutation = useMutation({
        mutationFn: (values: ManufacturerInput) => ManufacturersAPI.update(id, values),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["manufacturers"] });
            router.back();
        },
    });

    if (isManufacturerLoading || dealersLoading) {
        return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;
    }

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center' }}>
                <Button onClick={() => router.back()} sx={{ color: '#8A8F98', mr: 2 }}>
                    <ArrowBackIcon />
                </Button>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>Edit Manufacturer</Typography>
            </Box>
            <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
                <FormTextField name="name" control={control} label="Name" required />
                <FormTextField name="country" control={control} label="Country" required />
                
                <FormMultiSelectField 
                    name="dealer_id" 
                    control={control} 
                    label="Dealers" 
                    options={dealersData?.data.map(d => ({ label: d.name, value: d.id })) ?? []} 
                    required
                />

                <Button type="submit" variant="contained" sx={{ mt: 2, backgroundColor: '#5E6AD2', borderRadius: '6px' }}>Save</Button>
            </form>
        </Container>
    );
}

