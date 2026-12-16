import { useState } from "react";

export type SortDirection = "asc" | "desc";
export type SortModel = Record<string, SortDirection>;

export default function useSort() {
    const [sort, setSort] = useState<SortModel>({});

    const toggleSort = (field: string) => {
        setSort((prev) => {
            const current = prev[field];
            const next = { ...prev };
            if (current === "asc") {
                next[field] = "desc";
            } else if (current === "desc") {
                delete next[field];
            } else {
                next[field] = "asc";
            }
            return next;
        });
    };

    const setAllSort = (newSort: SortModel) => {
        setSort(newSort);
    };

    const resetSort = () => {
        setSort({});
    };

    return { sort, toggleSort, setAllSort, resetSort };
}

