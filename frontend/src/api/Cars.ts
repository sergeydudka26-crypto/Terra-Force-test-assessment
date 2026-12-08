import { Car, CarInput } from "../types/Car";
import { buildQuery, request } from "./Request";

export const CarsAPI = {
    list: async (
        filters?: Record<string, string>,
        sort?: Record<string, "asc" | "desc">,
        page?: number,
        limit?: number,
    ): Promise<{ data: Car[]; total: number }> => {
        return request<{ data: Car[]; total: number }>(
            buildQuery("/cars", { filters, sort, page, limit }),
        );
    },
    get: async (id: number): Promise<Car> => {
        return request<Car>(`/cars/${id}`);
    },
    create: async (car: CarInput): Promise<Car> => {
        return request<Car>("/cars", {
            method: "POST",
            body: JSON.stringify(car),
        });
    },
    update: async (id: number, car: CarInput): Promise<Car> => {
        return request<Car>(`/cars/${id}`, {
            method: "PUT",
            body: JSON.stringify(car),
        });
    },
    delete: async (id: number): Promise<void> => {
        return request<void>(`/cars/${id}`, {
            method: "DELETE",
        });
    },
};
