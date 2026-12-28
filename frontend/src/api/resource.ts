import { request } from './client';
import { buildQuery, QueryOptions } from './Request';

type ResourceResponse<T> = { data: T };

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
    get: async (id: number) => {
      const response = await request<ResourceResponse<T>>(`${path}/${id}`);
      return response.data;
    },
    create: async (data: TInput) => {
      const response = await request<ResourceResponse<T>>(path, {
        method: 'POST',
        body: JSON.stringify(data),
      });
      return response.data;
    },
    update: async (id: number, data: TInput) => {
      const response = await request<ResourceResponse<T>>(`${path}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
      return response.data;
    },
    delete: (id: number) => request<void>(`${path}/${id}`, { method: 'DELETE' }),
  };
}
