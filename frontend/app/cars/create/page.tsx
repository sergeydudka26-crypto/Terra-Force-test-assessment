"use client";

import { CarsAPI } from "@/src/api/Cars";
import { DealersAPI } from "@/src/api/Dealers";
import { ManufacturersAPI } from "@/src/api/Manufacturers";
import Loading from "@/src/components/Loading";
import { CarInput } from "@/src/types/Car";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export default function CarsCreatePage() {
    const router = useRouter();
    const queryClient = useQueryClient();

    const { data: manufacturersData, isLoading: isManufacturersLoading } = useQuery({
        queryKey: ["manufacturers"],
        queryFn: () => ManufacturersAPI.list({ limit: 100 }),
    });

    const { data: dealersData, isLoading: isDealersLoading } = useQuery({
        queryKey: ["dealers"],
        queryFn: () => DealersAPI.list({ limit: 100 }),
    });

    const { register, handleSubmit } = useForm<CarInput>();

    const mutation = useMutation({
        mutationFn: (values: CarInput) => CarsAPI.create(values),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["cars"] });
            router.push("/cars");
        },
    });

    if (isManufacturersLoading || isDealersLoading) {
        return <Loading />;
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-4xl font-bold">Create Car</h1>
            <form
                onSubmit={handleSubmit((data) => mutation.mutate(data))}
                className="flex flex-col space-y-4 mt-4 w-full max-w-md"
            >
                <input {...register("model", { required: true })} placeholder="Model" className="border p-2" />
                <input {...register("color", { required: true })} placeholder="Color" className="border p-2" />
                <input {...register("vin", { required: true })} placeholder="VIN" className="border p-2" />
                <input type="number" {...register("year", { required: true, valueAsNumber: true })} placeholder="Year" className="border p-2" />
                <input type="number" {...register("price", { required: true, valueAsNumber: true })} placeholder="Price (USD)" className="border p-2" />
                
                <select {...register("manufacturer_id", { required: true, valueAsNumber: true })} className="border p-2">
                    {manufacturersData?.data.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                </select>

                <select {...register("dealer_id", { required: true, valueAsNumber: true })} className="border p-2">
                    {dealersData?.data.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>

                <button type="submit" className="bg-blue-500 text-white py-2 rounded">Create</button>
            </form>
        </div>
    );
}
