import { TableCell, TableRow, TableSortLabel, TextField } from "@mui/material";
import { ColumnDefinition } from "./DataGrid";
import { useEffect, useState } from "react";

interface DataGridHeaderProps<T> {
    columns: ColumnDefinition<T>[];
    filters: Record<string, string>;
    sort: Record<string, "asc" | "desc">;
    onFilterChange: (filters: Record<string, string>) => void;
    onSortChange: (sort: Record<string, "asc" | "desc">) => void;
}

function shallowEqual(a: Record<string, string>, b: Record<string, string>) {
    const aKeys = Object.keys(a);
    const bKeys = Object.keys(b);
    return aKeys.length === bKeys.length && aKeys.every((k) => a[k] === b[k]);
}

export function DataGridHeader<T>({
    columns,
    filters,
    sort,
    onFilterChange,
    onSortChange,
}: DataGridHeaderProps<T>) {
    const [prevFilters, setPrevFilters] =
        useState<Record<string, string>>(filters);
    const [localFilters, setLocalFilters] =
        useState<Record<string, string>>(filters);

    useEffect(() => {
        const handler = setTimeout(() => {
            const cleaned: Record<string, string> = {};
            for (const [key, val] of Object.entries(localFilters)) {
                if (val !== undefined && val !== null && val.trim() !== "") {
                    cleaned[key] = val;
                }
            }

            if (!shallowEqual(prevFilters, cleaned)) {
                setPrevFilters(cleaned);
                onFilterChange(cleaned);
            }
        }, 500);
        return () => clearTimeout(handler);
    }, [localFilters, prevFilters, onFilterChange]);

    const handleFilterChange = (field: string, value: string) => {
        setLocalFilters((prev) => ({ ...prev, [field]: value }));
    };

    const handleSortChange = (field: string) => {
        const current = sort[field];
        const nextSort = { ...sort };
        if (current === "asc") {
            nextSort[field] = "desc";
        } else if (current === "desc") {
            delete nextSort[field];
        } else {
            nextSort[field] = "asc";
        }
        onSortChange(nextSort);
    };

    return (
        <>
            <TableRow>
                {columns.map((column) => (
                    <TableCell key={column.field}>
                        {column.sortable !== false ? (
                            <TableSortLabel
                                active={!!sort[column.field]}
                                direction={sort[column.field] || "asc"}
                                onClick={() => handleSortChange(column.field)}
                            >
                                {column.headerName}
                            </TableSortLabel>
                        ) : (
                            column.headerName
                        )}
                    </TableCell>
                ))}
            </TableRow>
            <TableRow>
                {columns.map((column) => (
                    <TableCell key={`filter-${column.field}`}>
                        {column.filterable !== false && (
                            <TextField
                                size="small"
                                type={column.type || "text"}
                                value={localFilters[column.field] || ""}
                                onChange={(e) => {
                                    handleFilterChange(
                                        column.field,
                                        e.target.value,
                                    );
                                }}
                                placeholder={`Filter by ${column.headerName}`}
                                inputProps={{
                                    "aria-label": `Filter by ${column.headerName}`,
                                }}
                            />
                        )}
                    </TableCell>
                ))}
            </TableRow>
        </>
    );
}
