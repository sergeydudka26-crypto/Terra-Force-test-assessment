import { useCallback, useState } from "react";

export type Filters = Record<string, string>;

export default function useFilters() {
    const [filters, setFilters] = useState<Filters>({});

    const setFilter = useCallback((field: string, value: string) => {
        setFilters((prev) => {
            const next = { ...prev };
            if (value) {
                next[field] = value;
            } else {
                delete next[field];
            }
            return next;
        });
    }, []);

    const setAllFilters = useCallback((newFilters: Filters) => {
        setFilters(newFilters);
    }, []);

    const resetFilters = useCallback(() => {
        setFilters({});
    }, []);

    return { filters, setFilter, setAllFilters, resetFilters };
}
