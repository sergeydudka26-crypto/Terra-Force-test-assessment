import { URL } from "url";

export type SortDirection = "asc" | "desc";

type QueryOptions = {
    filters?: Record<string, string>;
    sort?: Record<string, SortDirection>;
    page?: number;
    limit?: number;
};

const BASE_URL =
    process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000/api/v1";

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const res = await fetch(`${BASE_URL}${path}`, {
        cache: "no-store",
        ...init,
        headers: {
            Accept: "application/json",
            ...(init?.body ? { "Content-Type": "application/json" } : {}),
            ...init?.headers,
        },
    });

    if (!res.ok) {
        try {
            const body = await res.json();
            alert(body?.message);
        } catch (_) {}

        throw new Error(`Request failed: ${res.status}`);
    }

    if (res.status === 204) {
        return undefined as T;
    }

    return res.json() as Promise<T>;
}

export function buildQuery(
    url: string | URL,
    { filters, sort, page, limit }: QueryOptions,
): string {
    const params = new URLSearchParams();

    if (filters) {
        for (const [key, value] of Object.entries(filters)) {
            params.set(`filter[${key}]`, value);
        }
    }

    if (sort) {
        for (const [key, value] of Object.entries(sort)) {
            params.set(`sort[${key}]`, value);
        }
    }

    if (page !== undefined) {
        params.set("page", page.toString());
    }

    if (limit !== undefined) {
        params.set("limit", limit.toString());
    }

    const query = params.toString();

    if (typeof url === "string") {
        return url + (query ? "?" + query : "");
    } else {
        return (url.search = query).toString();
    }
}
