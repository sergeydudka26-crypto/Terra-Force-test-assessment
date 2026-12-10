"use client";

import { CarsAPI } from "@/src/api/Cars";
import { DealersAPI } from "@/src/api/Dealers";
import { ManufacturersAPI } from "@/src/api/Manufacturers";
import Loading from "@/src/components/Loading";
import { CarInput } from "@/src/types/Car";
import { Dealer } from "@/src/types/Dealer";
import { Manufacturer } from "@/src/types/Manufacturer";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export default function CarsCreatePage() {
    const [manufacturers, setManufacturers] = useState<Manufacturer[]>([]);
    const [dealers, setDealers] = useState<Dealer[]>([]);
    const [loadingData, setLoadingData] = useState(true);

    const router = useRouter();

    const { register, handleSubmit, reset } = useForm<CarInput>({
        defaultValues: {
            model: "",
            size: "",
            color: "",
            fuel: "",
            manufacturer_id: 0,
            dealer_id: 0,
        },
    });

    useEffect(() => {
        const loadOptions = async () => {
            try {
                const [manufacturerData, dealerData] = await Promise.all([
                    ManufacturersAPI.list(undefined, undefined, undefined, 100),
                    DealersAPI.list(undefined, undefined, undefined, 100),
                ]);

                setManufacturers(manufacturerData.data);
                setDealers(dealerData.data);
            } finally {
                setLoadingData(false);
            }
        };

        void loadOptions();
    }, []);

    const onSubmit = async (values: CarInput) => {
        await CarsAPI.create(values);
        reset();
        router.back();
    };

    if (loadingData) {
        return <Loading />;
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-4xl font-bold">Create Car</h1>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col space-y-4 mt-4"
            >
                <label className="flex gap-4 items-center">
                    <span>Model:</span>
                    <input {...register("model", { required: true })} />
                </label>

                <label className="flex gap-4 items-center">
                    <span>Size:</span>
                    <input {...register("size", { required: true })} />
                </label>

                <label className="flex gap-4 items-center">
                    <span>Color:</span>
                    <input {...register("color", { required: true })} />
                </label>

                <label className="flex gap-4 items-center">
                    <span>Fuel:</span>
                    <input {...register("fuel", { required: true })} />
                </label>

                <label className="flex gap-4 items-center">
                    <span>Manufacturer:</span>
                    <select
                        {...register("manufacturer_id", {
                            valueAsNumber: true,
                            required: true,
                        })}
                    >
                        {manufacturers.map((manufacturer) => (
                            <option
                                className="text-black"
                                key={manufacturer.id}
                                value={manufacturer.id}
                            >
                                {manufacturer.name}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="flex gap-4 items-center">
                    <span>Dealer:</span>
                    <select
                        {...register("dealer_id", {
                            valueAsNumber: true,
                            required: true,
                        })}
                    >
                        {dealers.map((dealer) => (
                            <option
                                className="text-black"
                                key={dealer.id}
                                value={dealer.id}
                            >
                                {dealer.name}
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
                        onClick={() => router.push("/cars")}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}
