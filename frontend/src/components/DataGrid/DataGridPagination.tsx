import { TablePagination } from "@mui/material";

interface DataGridPaginationProps {
    rowCount: number;
    page: number;
    limit: number;
    onPaginationChange: (page: number, limit: number) => void;
}

export function DataGridPagination({
    rowCount,
    page,
    limit,
    onPaginationChange,
}: DataGridPaginationProps) {
    return (
        <TablePagination
            component="div"
            count={rowCount}
            page={page - 1} // Convert 1-based API page to 0-based MUI
            onPageChange={(_, newPage) => onPaginationChange(newPage + 1, limit)}
            rowsPerPage={limit}
            onRowsPerPageChange={(e) =>
                onPaginationChange(1, parseInt(e.target.value, 10))
            }
            rowsPerPageOptions={[5, 10]}
        />
    );
}
