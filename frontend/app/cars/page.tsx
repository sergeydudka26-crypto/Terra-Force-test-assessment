"use client";

import { CarsAPI } from "@/src/api/Cars";
import { Car } from "@/src/types/Car";
import { useRouter } from "next/navigation";
import { DataGrid } from "@/src/components/DataGrid/DataGrid";
import { useQuery } from "@tanstack/react-query";
import useFilters from "@/src/components/DataGrid/hooks/useFilters";
import usePage from "@/src/components/DataGrid/hooks/usePage";
import useSort from "@/src/components/DataGrid/hooks/useSort";
import Link from "next/link";
import { useState } from "react";

export default function CarsPage() {
    const [refresh, setRefresh] = useState(false);

    const { filters, setAllFilters } = useFilters();
    const { page, limit, setPageAndLimit, resetPage } = usePage();
    const { sort, setAllSort } = useSort();

    const router = useRouter();

    const { data, refetch } = useQuery({
        queryKey: ["cars", { filters, page, limit, sort, refresh }],
        queryFn: () => CarsAPI.list({ filters, sort, page, limit }),
    });

    return (
        <div className="flex flex-col items-center min-h-screen py-2 min-w-full">
            <div className="flex justify-between items-center min-w-full px-4 mb-8">
                <h1 className="text-4xl font-bold">Cars Page</h1>
                <Link
                    href={"/cars/create"}
                    className="bg-green-800 text-white px-4 py-2 rounded"
                >
                    Create
                </Link>
            </div>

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
                            <div className="flex space-x-2">
                                <button
                                    className="bg-blue-500 text-white px-4 rounded"
                                    onClick={() =>
                                        router.push(`/cars/${params.row.id}`)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    className="bg-red-500 text-white px-4 rounded"
                                    onClick={async () => {
                                        if (confirm("Delete this Car?")) {
                                            try {
                                                await CarsAPI.delete(
                                                    params.row.id,
                                                );
                                                refetch();
                                            } catch (_) {
                                                alert(
                                                    "Can't delete Car! Maybe it has relations.",
                                                );
                                            }
                                        }
                                    }}
                                >
                                    Delete
                                </button>
                            </div>
                        ),
                    },
                ]}
            />
        </div>
    );
}
