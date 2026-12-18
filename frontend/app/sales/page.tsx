'use client';

import { SalesAPI } from '@/src/api/Sales';
import { DataGrid } from '@/src/components/DataGrid/DataGrid';
import { useQuery } from '@tanstack/react-query';
import useFilters from '@/src/components/DataGrid/hooks/useFilters';
import usePage from '@/src/components/DataGrid/hooks/usePage';
import useSort from '@/src/components/DataGrid/hooks/useSort';
import { Box, Typography, Container } from '@mui/material';

export default function SalesPage() {
  const { filters, setAllFilters } = useFilters();
  const { page, limit, setPageAndLimit, resetPage } = usePage();
  const { sort, setAllSort } = useSort();

  const { data } = useQuery({
    queryKey: ['sales', { filters, page, limit, sort }],
    queryFn: () => SalesAPI.list({ filters, sort, page, limit }),
    staleTime: 5000,
  });

  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          mb: 4,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          Sales
        </Typography>
      </Box>

      <DataGrid
        rows={data?.data ?? []}
        rowCount={data?.total ?? 0}
        filters={filters}
        sort={sort}
        page={page}
        limit={limit}
        onFilterChange={(newFilters) => {
          setAllFilters(newFilters);
          resetPage();
        }}
        onSortChange={(newSort) => {
          setAllSort(newSort);
          resetPage();
        }}
        onPaginationChange={(newPage, newLimit) => {
          setPageAndLimit(newPage, newLimit);
        }}
        getRowId={(row) => row.id}
        columns={[
          { field: 'id', headerName: 'ID', width: 50 },
          {
            field: 'car',
            headerName: 'Car',
            width: 200,
            valueGetter: (_, row) => row.car.model,
          },
          {
            field: 'dealer',
            headerName: 'Dealer',
            width: 200,
            valueGetter: (_, row) => row.dealer.name,
          },
          {
            field: 'employee',
            headerName: 'Employee',
            width: 200,
            valueGetter: (_, row) => `${row.employee.first_name} ${row.employee.last_name}`,
          },
          { field: 'list_price', headerName: 'List Price', width: 120 },
          { field: 'sold_price', headerName: 'Sold Price', width: 120 },
          { field: 'sold_at', headerName: 'Sold Date', width: 150 },
        ]}
      />
    </Container>
  );
}
