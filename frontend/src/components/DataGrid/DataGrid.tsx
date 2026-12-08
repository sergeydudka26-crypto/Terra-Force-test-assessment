"use client";

import {
    DataGrid as DataGridMUI,
    DataGridProps as DataGridMUIProps,
    GridValidRowModel,
} from "@mui/x-data-grid";

type DataGridProps = Omit<DataGridMUIProps, "rows">;

export function DataGrid<T extends GridValidRowModel>(
    props: DataGridProps & { rows: T[] },
) {
    return (
        <div className="min-w-full overflow-x-auto overflow-y-hidden max-w-dvw px-4">
            <DataGridMUI
                autoHeight={true}
                disableMultipleRowSelection={true}
                disableRowSelectionOnClick={true}
                filterMode="server"
                sortingMode="server"
                pageSizeOptions={[5, 10]}
                initialState={{
                    pagination: { paginationModel: { page: 0, pageSize: 5 } },
                }}
                slotProps={{
                    filterPanel: {
                        filterFormProps: {
                            columnInputProps: { sx: { display: "none" } },
                            operatorInputProps: { sx: { display: "none" } },
                            logicOperatorInputProps: {
                                sx: { display: "none" },
                            },
                        },
                    },
                }}
                filterDebounceMs={500}
                paginationMode="server"
                {...props}
            />
        </div>
    );
}
