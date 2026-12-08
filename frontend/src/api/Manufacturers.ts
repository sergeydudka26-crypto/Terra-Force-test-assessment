import { Manufacturer, ManufacturerInput } from "../types/Manufacturer";
import { buildQuery, request } from "./Request";

export const ManufacturersAPI = {
    list: async (
        filters?: Record<string, string>,
        sort?: Record<string, "asc" | "desc">,
        page?: number,
        limit?: number,
    ): Promise<{ data: Manufacturer[]; total: number }> => {
        return request<{ data: Manufacturer[]; total: number }>(
            buildQuery("/manufacturers", { filters, sort, page, limit }),
        );
    },
    get: async (id: number): Promise<Manufacturer> => {
        return request<Manufacturer>(`/manufacturers/${id}`);
    },
    create: async (manufacturer: ManufacturerInput): Promise<Manufacturer> => {
        return request<Manufacturer>("/manufacturers", {
            method: "POST",
            body: JSON.stringify(manufacturer),
        });
    },
    update: async (
        id: number,
        manufacturer: ManufacturerInput,
    ): Promise<Manufacturer> => {
        return request<Manufacturer>(`/manufacturers/${id}`, {
            method: "PUT",
            body: JSON.stringify(manufacturer),
        });
    },
    delete: async (id: number): Promise<void> => {
        return request<void>(`/manufacturers/${id}`, {
            method: "DELETE",
        });
    },
};
