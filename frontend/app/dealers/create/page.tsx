"use client";

import { DealersAPI } from "@/src/api/Dealers";
import { DealerInput } from "@/src/types/Dealer";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

export default function DealerCreatePage() {
    const router = useRouter();

    const { register, handleSubmit, reset } = useForm<DealerInput>({
        defaultValues: {
            name: "",
            city: "",
            country: "",
            employees_count: 0,
        },
    });

    const onSubmit = async (values: DealerInput) => {
        await DealersAPI.create(values);
        reset();
        router.back();
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-4xl font-bold">Create Dealer</h1>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col space-y-4 mt-4"
            >
                <label className="flex gap-4 items-center">
                    <span>Name:</span>
                    <input {...register("name", { required: true })} />
                </label>

                <label className="flex gap-4 items-center">
                    <span>City:</span>
                    <input {...register("city", { required: true })} />
                </label>

                <label className="flex gap-4 items-center">
                    <span>Country:</span>
                    <input {...register("country", { required: true })} />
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
