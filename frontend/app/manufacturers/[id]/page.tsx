"use client";

import { ManufacturersAPI } from "@/src/api/Manufacturers";
import Loading from "@/src/components/Loading";
import { ManufacturerInput } from "@/src/types/Manufacturer";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export default function ManufacturersEditPage() {
    const [loading, setLoading] = useState(true);

    const params = useParams<{ id: string }>();
    const router = useRouter();

    const { register, handleSubmit, reset } = useForm<ManufacturerInput>({
        defaultValues: {
            name: "",
            country: "",
        },
    });

    useEffect(() => {
        const load = async () => {
            const manufacturer = await ManufacturersAPI.get(Number(params.id));

            reset({
                ...manufacturer,
            });

            setLoading(false);
        };

        load();
    }, [params.id, reset]);

    const onSubmit = async (values: ManufacturerInput) => {
        await ManufacturersAPI.update(Number(params.id), values);
        router.back();
    };

    if (loading) {
        return <Loading />;
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-4xl font-bold">Edit Manufacturer</h1>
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
