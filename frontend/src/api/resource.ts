import { request } from "./client";
import { buildQuery, QueryOptions } from "./Request";

export function createResource<T, TInput>(path: string) {
    return {
        list: async (options: QueryOptions = {}) => {
            const response = await request<{
                data: T[];
                meta: { total: number };
            }>(buildQuery(path, options));
            return {
                data: response.data,
                total: response.meta.total,
            };
        },
        get: (id: number) => request<T>(`${path}/${id}`),
        create: (data: TInput) => request<T>(path, { method: "POST", body: JSON.stringify(data) }),
        update: (id: number, data: TInput) => request<T>(`${path}/${id}`, { method: "PUT", body: JSON.stringify(data) }),
        delete: (id: number) => request<void>(`${path}/${id}`, { method: "DELETE" }),
    };
}

