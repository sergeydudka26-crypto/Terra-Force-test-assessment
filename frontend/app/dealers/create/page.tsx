"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { DealersAPI } from "@/src/api/Dealers";
import { ManufacturersAPI } from "@/src/api/Manufacturers";
import { DealerInput } from "@/src/types/Dealer";
import { FormTextField } from "@/src/components/Form/FormTextField";
import { FormMultiSelectField } from "@/src/components/Form/FormMultiSelectField";
import { Box, Button, Typography, Container, CircularProgress } from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function DealerCreatePage() {
    const router = useRouter();
    const queryClient = useQueryClient();

    const { data: manufacturersData, isLoading: manufacturerLoading } = useQuery({
        queryKey: ["manufacturers"],
        queryFn: () => ManufacturersAPI.list({ limit: 100 }),
    });

    const { control, handleSubmit } = useForm<DealerInput>({
        defaultValues: {
            name: "",
            city: "",
            country: "",
            employees_count: 0,
            manufacturer_id: [],
        },
    });

    const mutation = useMutation({
        mutationFn: (values: DealerInput) => DealersAPI.create(values),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["dealers"] });
            router.push("/dealers");
        },
    });

    if (manufacturerLoading) {
        return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;
    }

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center' }}>
                <Button onClick={() => router.back()} sx={{ color: '#8A8F98', mr: 2 }}>
                    <ArrowBackIcon />
                </Button>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>Create Dealer</Typography>
            </Box>
            <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
                <FormTextField name="name" control={control} label="Name" required />
                <FormTextField name="city" control={control} label="City" required />
                <FormTextField name="country" control={control} label="Country" required />
                
                <FormMultiSelectField 
                    name="manufacturer_id" 
                    control={control} 
                    label="Manufacturers" 
                    options={manufacturersData?.data.map(m => ({ label: m.name, value: m.id })) ?? []} 
                    required
                />

                <Button type="submit" variant="contained" sx={{ mt: 2, backgroundColor: '#5E6AD2', borderRadius: '6px' }}>Create</Button>
            </form>
        </Container>
    );
}

