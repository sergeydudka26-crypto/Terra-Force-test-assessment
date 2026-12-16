export type SortDirection = "asc" | "desc";

export type QueryOptions = {
    filters?: Record<string, string>;
    sort?: Record<string, SortDirection>;
    page?: number;
    limit?: number;
};

export function buildQuery(
    url: string | URL,
    { filters, sort, page, limit }: QueryOptions = {},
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
