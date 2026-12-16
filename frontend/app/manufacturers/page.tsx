"use client";

import { useRouter } from "next/navigation";
import { DataGrid } from "@/src/components/DataGrid/DataGrid";
import { useEffect, useState } from "react";
import useFilters from "@/src/components/DataGrid/hooks/useFilters";
import usePage from "@/src/components/DataGrid/hooks/usePage";
import useSort from "@/src/components/DataGrid/hooks/useSort";
import { Manufacturer } from "@/src/types/Manufacturer";
import { ManufacturersAPI } from "@/src/api/Manufacturers";
import Link from "next/link";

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
        <div className="flex flex-col items-center min-h-screen py-2">
            <div className="flex justify-between items-center min-w-full px-4 mb-8">
                <h1 className="text-4xl font-bold">Manufacturers Page</h1>
                <Link
                    href={"/manufacturers/create"}
                    className="bg-green-800 text-white px-4 py-2 rounded"
                >
                    Create
                </Link>
            </div>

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
                            <div className="flex space-x-2">
                                <button
                                    className="bg-blue-500 text-white px-4 rounded"
                                    onClick={() =>
                                        router.push(
                                            `/manufacturers/${params.row.id}`,
                                        )
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    className="bg-red-500 text-white px-4 rounded"
                                    onClick={async () => {
                                        if (
                                            confirm("Delete this manufacturer?")
                                        ) {
                                            await ManufacturersAPI.delete(
                                                params.row.id,
                                            );

                                            setRefresh((current) => !current);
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

