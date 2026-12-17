"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { UsersAPI } from "@/src/api/Users";
import { UserInput } from "@/src/types/User";
import { FormTextField } from "@/src/components/Form/FormTextField";
import { Box, Button, Typography, Container } from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function UserCreatePage() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const { control, handleSubmit } = useForm<UserInput>();

    const mutation = useMutation({
        mutationFn: (values: UserInput) => UsersAPI.create(values),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["users"] });
            router.push("/users");
        },
    });

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center' }}>
                <Button onClick={() => router.back()} sx={{ color: '#8A8F98', mr: 2 }}>
                    <ArrowBackIcon />
                </Button>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>Create User</Typography>
            </Box>
            <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
                <FormTextField name="name" control={control} label="Name" required />
                <FormTextField name="email" control={control} label="Email" required type="email" />
                <FormTextField name="password" control={control} label="Password" required type="password" />
                
                <Button type="submit" variant="contained" sx={{ mt: 2, backgroundColor: '#5E6AD2', borderRadius: '6px' }}>Create</Button>
            </form>
        </Container>
    );
}
