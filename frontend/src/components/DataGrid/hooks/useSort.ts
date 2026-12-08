import { GridSortModel } from "@mui/x-data-grid";
import { useState } from "react";

type SortDirection = "asc" | "desc";

export default function useSort() {
    const [sort, setSort] = useState<Record<string, SortDirection>>({});

    const onSortModelChange = (newSortModel: GridSortModel) => {
        const sortParams: Record<string, SortDirection> = {};
        newSortModel.forEach((sortItem) => {
            if (["asc", "desc"].includes(sortItem.sort ?? "")) {
                sortParams[sortItem.field] = sortItem.sort as SortDirection;
            }
        });
        setSort(sortParams);
    };

    return { sort, onSortModelChange };
}
