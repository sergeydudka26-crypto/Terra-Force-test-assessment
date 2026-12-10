"use client";

import { CarsAPI } from "@/src/api/Cars";
import { Car } from "@/src/types/Car";
import { useRouter } from "next/navigation";
import { DataGrid } from "@/src/components/DataGrid/DataGrid";
import { Manufacturer } from "@/src/types/Manufacturer";
import { Dealer } from "@/src/types/Dealer";
import { useEffect, useState } from "react";
import useFilters from "@/src/components/DataGrid/hooks/useFilters";
import usePage from "@/src/components/DataGrid/hooks/usePage";
import useSort from "@/src/components/DataGrid/hooks/useSort";
import Link from "next/link";

export default function CarsPage() {
    const [cars, setCars] = useState<Car[]>([]);
    const [total, setTotal] = useState<number>(0);
    const [refresh, setRefresh] = useState(false);

    const { filters, onFilterModelChange } = useFilters();
    const { page, limit, onPageModelChange } = usePage();
    const { sort, onSortModelChange } = useSort();

    const router = useRouter();

    useEffect(() => {
        const fetchData = async () => {
            const response = await CarsAPI.list(filters, sort, page, limit);

            setCars(response.data);
            setTotal(response.total);
        };

        fetchData();
    }, [filters, page, limit, sort, refresh]);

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
                rows={cars}
                rowCount={total}
                onFilterModelChange={onFilterModelChange}
                onPaginationModelChange={onPageModelChange}
                onSortModelChange={onSortModelChange}
                getRowId={(row) => row.id}
                columns={[
                    { field: "id", headerName: "ID", width: 100 },
                    { field: "model", headerName: "Model", width: 150 },
                    {
                        field: "manufacturer",
                        headerName: "Manufacturer",
                        width: 200,
                        valueGetter: (params: Manufacturer) => params.name,
                    },
                    {
                        field: "dealer",
                        headerName: "Dealer",
                        width: 200,
                        valueGetter: (params: Dealer) => params.name,
                    },
                    { field: "size", headerName: "Size", width: 100 },
                    { field: "color", headerName: "Color", width: 150 },
                    { field: "fuel", headerName: "Fuel", width: 150 },
                    {
                        field: "actions",
                        headerName: "Actions",
                        width: 150,
                        sortable: false,
                        disableColumnMenu: true,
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

                                                setRefresh(
                                                    (current) => !current,
                                                );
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
