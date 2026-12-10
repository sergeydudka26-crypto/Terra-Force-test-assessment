"use client";

import { DealersAPI } from "@/src/api/Dealers";
import { ManufacturersAPI } from "@/src/api/Manufacturers";
import { Dealer } from "@/src/types/Dealer";
import { ManufacturerInput } from "@/src/types/Manufacturer";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export default function ManufacturerCreatePage() {
    const [dealers, setDealers] = useState<Dealer[]>([]);

    const router = useRouter();

    const { register, handleSubmit, reset } = useForm<ManufacturerInput>({
        defaultValues: {
            name: "",
            country: "",
        },
    });

    const onSubmit = async (values: ManufacturerInput) => {
        await ManufacturersAPI.create(values);
        reset();
        router.back();
    };

    useEffect(() => {
        const loadDealers = async () => {
            const response = await DealersAPI.list(
                undefined,
                undefined,
                undefined,
                100,
            );
            setDealers(response.data);
        };

        loadDealers();
    }, []);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-4xl font-bold">Create Manufacturer</h1>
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
                    <span>Dealers:</span>
                    <select
                        multiple={true}
                        {...register("dealer_id", { required: true })}
                    >
                        {dealers.map((dealer) => (
                            <option
                                className=" checked:text-blue-400 checked:bg-transparent selection:text-blue-600"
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
                        onClick={() => router.push("/manufacturers")}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}
