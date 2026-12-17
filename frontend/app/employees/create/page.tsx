"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { EmployeesAPI } from "@/src/api/Employees";
import { EmployeeInput } from "@/src/types/Employee";
import { FormTextField } from "@/src/components/Form/FormTextField";
import { Box, Button, Typography, Container } from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function EmployeeCreatePage() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const { control, handleSubmit } = useForm<EmployeeInput>();

    const mutation = useMutation({
        mutationFn: (values: EmployeeInput) => EmployeesAPI.create(values),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["employees"] });
            router.push("/employees");
        },
    });

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center' }}>
                <Button onClick={() => router.back()} sx={{ color: '#8A8F98', mr: 2 }}>
                    <ArrowBackIcon />
                </Button>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>Create Employee</Typography>
            </Box>
            <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
                <FormTextField name="first_name" control={control} label="First Name" required />
                <FormTextField name="last_name" control={control} label="Last Name" required />
                <FormTextField name="email" control={control} label="Email" required type="email" />
                <FormTextField name="phone" control={control} label="Phone" />
                <FormTextField name="position" control={control} label="Position" required />
                <FormTextField name="department" control={control} label="Department" required />
                <FormTextField name="salary" control={control} label="Salary" type="number" />
                <FormTextField name="hire_date" control={control} label="Hire Date" type="date" InputLabelProps={{ shrink: true }} />
                
                <Button type="submit" variant="contained" sx={{ mt: 2, backgroundColor: '#5E6AD2', borderRadius: '6px' }}>Create</Button>
            </form>
        </Container>
    );
}
