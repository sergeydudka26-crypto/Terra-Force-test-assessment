"use client";

import { CarsAPI } from "@/src/api/Cars";
import { useRouter } from "next/navigation";
import { DataGrid } from "@/src/components/DataGrid/DataGrid";
import { useQuery } from "@tanstack/react-query";
import useFilters from "@/src/components/DataGrid/hooks/useFilters";
import usePage from "@/src/components/DataGrid/hooks/usePage";
import useSort from "@/src/components/DataGrid/hooks/useSort";
import { Box, Typography, Container } from "@mui/material";
import {
    CreateButton,
    EditButton,
    DeleteButton,
} from "@/src/components/ui/Buttons";

export default function CarsPage() {
    const { filters, setAllFilters } = useFilters();
    const { page, limit, setPageAndLimit, resetPage } = usePage();
    const { sort, setAllSort } = useSort();

    const router = useRouter();

    const { data, refetch } = useQuery({
        queryKey: ["cars", { filters, page, limit, sort }],
        queryFn: () => CarsAPI.list({ filters, sort, page, limit }),
        staleTime: 5000,
    });

    return (
        <Container maxWidth="lg" sx={{ mt: 4 }}>
            <Box
                sx={{
                    mb: 4,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Typography variant="h4" sx={{ fontWeight: 600 }}>
                    Cars Page
                </Typography>
                <CreateButton href="/cars/create">Create</CreateButton>
            </Box>

            <DataGrid
                rows={data?.data ?? []}
                rowCount={data?.total ?? 0}
                filters={filters}
                sort={sort}
                page={page}
                limit={limit}
                onFilterChange={(newFilters) => {
                    setAllFilters(newFilters);
                    resetPage();
                }}
                onSortChange={(newSort) => {
                    setAllSort(newSort);
                    resetPage();
                }}
                onPaginationChange={(newPage, newLimit) => {
                    setPageAndLimit(newPage, newLimit);
                }}
                getRowId={(row) => row.id}
                columns={[
                    { field: "id", headerName: "ID", width: 50 },
                    { field: "model", headerName: "Model", width: 150 },
                    {
                        field: "manufacturer",
                        headerName: "Manufacturer",
                        width: 150,
                        valueGetter: (_, row) => row.manufacturer.name,
                    },
                    {
                        field: "dealer",
                        headerName: "Dealer",
                        width: 150,
                        valueGetter: (_, row) => row.dealer.name,
                    },
                    { field: "year", headerName: "Year", width: 80 },
                    { field: "price", headerName: "Price (USD)", width: 120 },
                    { field: "status", headerName: "Status", width: 120 },
                    {
                        field: "actions",
                        headerName: "Actions",
                        width: 150,
                        sortable: false,
                        filterable: false,
                        renderCell: (params) => (
                            <Box sx={{ display: "flex", gap: 1 }}>
                                <EditButton
                                    onClick={() =>
                                        router.push(`/cars/${params.row.id}`)
                                    }
                                />
                                <DeleteButton
                                    onClick={async () => {
                                        if (confirm("Delete this Car?")) {
                                            try {
                                                await CarsAPI.delete(
                                                    params.row.id,
                                                );
                                                refetch();
                                            } catch (error) {
                                                console.error(error);
                                                alert(
                                                    "Can't delete Car! Maybe it has relations.",
                                                );
                                            }
                                        }
                                    }}
                                />
                            </Box>
                        ),
                    },
                ]}
            />
        </Container>
    );
}
