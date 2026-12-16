"use client";

import { CarsAPI } from "@/src/api/Cars";
import { DealersAPI } from "@/src/api/Dealers";
import { ManufacturersAPI } from "@/src/api/Manufacturers";
import Loading from "@/src/components/Loading";
import { CarInput } from "@/src/types/Car";
import { Dealer } from "@/src/types/Dealer";
import { Manufacturer } from "@/src/types/Manufacturer";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export default function CarsEditPage() {
    const params = useParams<{ id: string }>();
    const router = useRouter();
    const queryClient = useQueryClient();

    const { data: car, isLoading: isCarLoading } = useQuery({
        queryKey: ["cars", params.id],
        queryFn: () => CarsAPI.get(Number(params.id)),
    });

    const { data: manufacturersData, isLoading: isManufacturersLoading } = useQuery({
        queryKey: ["manufacturers"],
        queryFn: () => ManufacturersAPI.list({ limit: 100 }),
    });

    const { data: dealersData, isLoading: isDealersLoading } = useQuery({
        queryKey: ["dealers"],
        queryFn: () => DealersAPI.list({ limit: 100 }),
    });

    const { register, handleSubmit, reset } = useForm<CarInput>();

    useEffect(() => {
        if (car) {
            reset({
                manufacturer_id: car.manufacturer_id,
                dealer_id: car.dealer_id,
                model: car.model,
                color: car.color,
                vin: car.vin,
                engine_volume: car.engine_volume,
                status: car.status,
                transmission: car.transmission,
                drive_type: car.drive_type,
                fuel_type: car.fuel_type,
                body_type: car.body_type,
                trim_level: car.trim_level,
                condition: car.condition,
                year: car.year,
                price: car.price,
            });
        }
    }, [car, reset]);

    const mutation = useMutation({
        mutationFn: (values: CarInput) => CarsAPI.update(Number(params.id), values),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["cars"] });
            router.back();
        },
    });

    if (isCarLoading || isManufacturersLoading || isDealersLoading) {
        return <Loading />;
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-4xl font-bold">Edit Car</h1>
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

                <button type="submit" className="bg-blue-500 text-white py-2 rounded">Save</button>
            </form>
        </div>
    );
}
