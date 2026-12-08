import { Dealer, DealerInput } from "../types/Dealer";
import { buildQuery, request } from "./Request";

export const DealersAPI = {
    list: async (
        filters?: Record<string, string>,
        sort?: Record<string, "asc" | "desc">,
        page?: number,
        limit?: number,
    ): Promise<{ data: Dealer[]; total: number }> => {
        return request<{ data: Dealer[]; total: number }>(
            buildQuery("/dealers", { filters, sort, page, limit }),
        );
    },
    get: async (id: number): Promise<Dealer> => {
        return request<Dealer>(`/dealers/${id}`);
    },
    create: async (dealer: DealerInput): Promise<Dealer> => {
        return request<Dealer>("/dealers", {
            method: "POST",
            body: JSON.stringify(dealer),
        });
    },
    update: async (id: number, dealer: DealerInput): Promise<Dealer> => {
        return request<Dealer>(`/dealers/${id}`, {
            method: "PUT",
            body: JSON.stringify(dealer),
        });
    },
    delete: async (id: number): Promise<void> => {
        return request<void>(`/dealers/${id}`, {
            method: "DELETE",
        });
    },
};
