"use client";

import { DealersAPI } from "@/src/api/Dealers";
import { ManufacturersAPI } from "@/src/api/Manufacturers";
import Loading from "@/src/components/Loading";
import { DealerInput } from "@/src/types/Dealer";
import { Manufacturer } from "@/src/types/Manufacturer";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export default function DealersEditPage() {
    const [manufacturers, setManufacturers] = useState<Manufacturer[]>([]);
    const [loading, setLoading] = useState(true);
    const [manufacturerLoading, setManufacturerLoading] = useState(true);

    const params = useParams<{ id: string }>();
    const router = useRouter();

    const { register, handleSubmit, reset } = useForm<DealerInput>({
        defaultValues: {
            name: "",
            city: "",
            country: "",
            employees_count: 0,
            manufacturer_id: [],
        },
    });

    useEffect(() => {
        const load = async () => {
            const dealer = await DealersAPI.get(Number(params.id));

            reset({
                name: dealer.name,
                country: dealer.country,
                city: dealer.city,
                employees_count: dealer.employees_count,
                manufacturer_id: dealer.manufacturers.map((manufacturer) =>
                    String(manufacturer.id),
                ),
            });

            setLoading(false);
        };

        load();
    }, [params.id, reset]);

    const onSubmit = async (values: DealerInput) => {
        await DealersAPI.update(Number(params.id), values);
        router.back();
    };

    useEffect(() => {
        const loadManufacturers = async () => {
            const response = await ManufacturersAPI.list(
                undefined,
                undefined,
                undefined,
                100,
            );

            setManufacturers(response.data);
            setManufacturerLoading(false);
        };

        loadManufacturers();
    }, []);

    if (loading || manufacturerLoading) {
        return <Loading />;
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-4xl font-bold">Edit Dealer</h1>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col space-y-4 mt-4"
            >
                <label className="flex gap-4 items-center">
                    <span>Name:</span>
                    <input {...register("name", { required: true })} />
                </label>

                <label className="flex gap-4 items-center">
                    <span>Country:</span>
                    <input {...register("country", { required: true })} />
                </label>

                <label className="flex gap-4 items-center">
                    <span>City:</span>
                    <input {...register("city", { required: true })} />
                </label>

                <label className="flex gap-4 items-center">
                    <span>Employees count:</span>
                    <input
                        {...register("employees_count", {
                            required: true,
                            valueAsNumber: true,
                        })}
                    />
                </label>

                <label className="flex gap-4 items-center">
                    <span>Manufacturers:</span>
                    <select
                        multiple={true}
                        {...register("manufacturer_id", { required: true })}
                    >
                        {manufacturers.map((manufacturer) => (
                            <option
                                className="checked:text-blue-400 checked:bg-transparent selection:text-blue-600"
                                key={manufacturer.id}
                                value={manufacturer.id}
                            >
                                {manufacturer.name}
                            </option>
                        ))}
                    </select>
                </label>

                <div className="flex space-x-4 justify-between">
                    <button
                        type="submit"
                        className="bg-blue-500 text-white py-2 px-4 rounded"
                    >
                        Save
                    </button>

                    <button
                        type="button"
                        className="bg-red-500 text-white py-2 px-4 rounded"
                        onClick={() => router.push("/dealers")}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}
