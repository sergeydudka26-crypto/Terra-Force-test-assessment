"use client";

import { useRouter } from "next/navigation";
import { DataGrid } from "@/src/components/DataGrid/DataGrid";
import { useEffect, useState } from "react";
import useFilters from "@/src/components/DataGrid/hooks/useFilters";
import usePage from "@/src/components/DataGrid/hooks/usePage";
import useSort from "@/src/components/DataGrid/hooks/useSort";
import { Manufacturer } from "@/src/types/Manufacturer";
import { ManufacturersAPI } from "@/src/api/Manufacturers";
import { Box, Typography, Container } from "@mui/material";
import { CreateButton, EditButton, DeleteButton } from "@/src/components/ui/Buttons";

export default function ManufacturersPage() {
    const [manufacturers, setManufacturers] = useState<Manufacturer[]>([]);
    const [total, setTotal] = useState<number>(0);
    const [refresh, setRefresh] = useState(false);

    const { filters, setAllFilters } = useFilters();
    const { page, limit, setPageAndLimit, resetPage } = usePage();
    const { sort, setAllSort } = useSort();

    const router = useRouter();

    useEffect(() => {
        const fetchData = async () => {
            const response = await ManufacturersAPI.list({ filters, sort, page, limit });

            setManufacturers(response.data);
            setTotal(response.total);
        };

        fetchData();
    }, [filters, page, limit, sort, refresh]);

    return (
        <Container maxWidth="lg" sx={{ mt: 4 }}>
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h4" sx={{ fontWeight: 600 }}>Manufacturers Page</Typography>
                <CreateButton href="/manufacturers/create">Create</CreateButton>
            </Box>

            <DataGrid
                rows={manufacturers}
                rowCount={total}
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
                    { field: "name", headerName: "Name", width: 100 },
                    { field: "country", headerName: "Country", width: 100 },
                    {
                        field: "cars_count",
                        headerName: "Cars",
                        width: 100,
                        type: "number",
                    },
                    {
                        field: "dealers_count",
                        headerName: "Dealers",
                        width: 100,
                        type: "number",
                    },
                    {
                        field: "actions",
                        headerName: "Actions",
                        width: 150,
                        sortable: false,
                        filterable: false,
                        renderCell: (params) => (
                            <Box sx={{ display: 'flex', gap: 1 }}>
                                <EditButton onClick={() => router.push(`/manufacturers/${params.row.id}`)} />
                                <DeleteButton
                                    onClick={async () => {
                                        if (confirm("Delete this manufacturer?")) {
                                            await ManufacturersAPI.delete(params.row.id);
                                            setRefresh((current) => !current);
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


