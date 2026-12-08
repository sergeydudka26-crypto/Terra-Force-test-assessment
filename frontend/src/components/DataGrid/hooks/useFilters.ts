import { GridFilterModel } from "@mui/x-data-grid";
import { useCallback, useState } from "react";

export default function useFilters() {
    const [filters, setFilters] = useState<Record<string, string>>({});

    const onFilterModelChange = useCallback((filterModel: GridFilterModel) => {
        const filters = filterModel.items.reduce(
            (acc, item) => {
                if (item.value) {
                    acc[item.field] = item.value;
                }
                return acc;
            },
            {} as Record<string, string>,
        );

        setFilters(filters);
    }, []);

    return { filters, onFilterModelChange };
}
