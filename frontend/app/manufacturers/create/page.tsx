"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { ManufacturersAPI } from "@/src/api/Manufacturers";
import { DealersAPI } from "@/src/api/Dealers";
import { ManufacturerInput } from "@/src/types/Manufacturer";
import { FormTextField } from "@/src/components/Form/FormTextField";
import { FormSelectField } from "@/src/components/Form/FormSelectField";
import { Box, Button, Typography, Container, CircularProgress } from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function ManufacturerCreatePage() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const { control, handleSubmit } = useForm<ManufacturerInput>();

    const { data: dealersData, isLoading } = useQuery({
        queryKey: ["dealers"],
        queryFn: () => DealersAPI.list({ limit: 100 }),
    });

    const mutation = useMutation({
        mutationFn: (values: ManufacturerInput) => ManufacturersAPI.create(values),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["manufacturers"] });
            router.push("/manufacturers");
        },
    });

    if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center' }}>
                <Button onClick={() => router.back()} sx={{ color: '#8A8F98', mr: 2 }}>
                    <ArrowBackIcon />
                </Button>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>Create Manufacturer</Typography>
            </Box>
            <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
                <FormTextField name="name" control={control} label="Name" required />
                <FormTextField name="country" control={control} label="Country" required />
                
                {/* Dealer selection needs MultiSelect, using SelectField as a placeholder for now */}
                <FormSelectField 
                    name="dealer_id" 
                    control={control} 
                    label="Dealers" 
                    options={dealersData?.data.map(d => ({ label: d.name, value: d.id })) ?? []} 
                />

                <Button type="submit" variant="contained" sx={{ mt: 2, backgroundColor: '#5E6AD2', borderRadius: '6px' }}>Create</Button>
            </form>
        </Container>
    );
}

