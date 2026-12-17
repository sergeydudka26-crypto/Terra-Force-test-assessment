"use client";

import { useRouter } from "next/navigation";
import { DataGrid } from "@/src/components/DataGrid/DataGrid";
import { Dealer } from "@/src/types/Dealer";
import { useEffect, useState } from "react";
import useFilters from "@/src/components/DataGrid/hooks/useFilters";
import usePage from "@/src/components/DataGrid/hooks/usePage";
import useSort from "@/src/components/DataGrid/hooks/useSort";
import { DealersAPI } from "@/src/api/Dealers";
import { Box, Typography, Container } from "@mui/material";
import { CreateButton, EditButton, DeleteButton } from "@/src/components/ui/Buttons";

export default function DealersPage() {
    const [dealers, setDealers] = useState<Dealer[]>([]);
    const [total, setTotal] = useState<number>(0);
    const [refresh, setRefresh] = useState(false);

    const { filters, setAllFilters } = useFilters();
    const { page, limit, setPageAndLimit, resetPage } = usePage();
    const { sort, setAllSort } = useSort();

    const router = useRouter();

    useEffect(() => {
        const fetchData = async () => {
            const response = await DealersAPI.list({ filters, sort, page, limit });

            setDealers(response.data);
            setTotal(response.total);
        };

        fetchData();
    }, [filters, page, limit, sort, refresh]);

    return (
        <Container maxWidth="lg" sx={{ mt: 4 }}>
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h4" sx={{ fontWeight: 600 }}>Dealers Page</Typography>
                <CreateButton href="/dealers/create">Create</CreateButton>
            </Box>

            <DataGrid
                rows={dealers}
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
                    { field: "name", headerName: "Name", width: 200 },
                    { field: "country", headerName: "Country", width: 100 },
                    { field: "city", headerName: "City", width: 100 },
                    {
                        field: "cars_count",
                        headerName: "Cars",
                        width: 100,
                        type: "number",
                    },
                    {
                        field: "employees_count",
                        headerName: "Employees",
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
                                <EditButton onClick={() => router.push(`/dealers/${params.row.id}`)} />
                                <DeleteButton
                                    onClick={async () => {
                                        if (confirm("Delete this dealer?")) {
                                            await DealersAPI.delete(params.row.id);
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


