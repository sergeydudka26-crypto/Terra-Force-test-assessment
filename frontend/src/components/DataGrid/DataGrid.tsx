'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Typography,
} from '@mui/material';
import { DataGridHeader } from './DataGridHeader';
import { DataGridPagination } from './DataGridPagination';
import React from 'react';
import DataGridPageHeader from './DataGridPageHeader';

export interface ColumnDefinition<T> {
  field: string;
  headerName: string;
  width?: number;
  sortable?: boolean;
  filterable?: boolean;
  filterValues?: Record<string, string>[];
  type?: 'text' | 'number';
  valueGetter?: (value: unknown, row: T) => unknown;
  renderCell?: (params: { row: T }) => React.ReactNode;
}

export type Row = {
  id: number;
  name: string;
  email: string;
};

interface DataGridProps<T> {
  title: string;
  createHref?: string;
  rows: T[];
  rowCount: number;
  columns: ColumnDefinition<T>[];
  filters: Record<string, string>;
  sort: Record<string, 'asc' | 'desc'>;
  page: number;
  limit: number;
  onFilterChange: (filters: Record<string, string>) => void;
  onSortChange: (sort: Record<string, 'asc' | 'desc'>) => void;
  onPaginationChange: (page: number, limit: number) => void;
  loading?: boolean;
  getRowId: (row: T) => string | number;
}

export function DataGrid<T>({
  title,
  createHref,
  rows,
  rowCount,
  columns,
  filters,
  sort,
  page,
  limit,
  onFilterChange,
  onSortChange,
  onPaginationChange,
  loading,
  getRowId,
}: DataGridProps<T>) {
  return (
    <div className="min-w-full overflow-x-auto">
      <DataGridPageHeader title={title} href={createHref} />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <DataGridHeader
              columns={columns}
              filters={filters}
              sort={sort}
              onFilterChange={onFilterChange}
              onSortChange={onSortChange}
            />
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={columns.length} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} align="center">
                  <Typography>No rows</Typography>
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row) => (
                <TableRow key={getRowId(row)}>
                  {columns.map((column) => {
                    const value = (row as Record<string, unknown>)[column.field];
                    return (
                      <TableCell key={column.field}>
                        {column.renderCell
                          ? column.renderCell({ row })
                          : column.valueGetter
                            ? String(column.valueGetter(value, row) ?? '')
                            : String(value ?? '')}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        <DataGridPagination
          rowCount={rowCount}
          page={page}
          limit={limit}
          onPaginationChange={onPaginationChange}
        />
      </TableContainer>
    </div>
  );
}
