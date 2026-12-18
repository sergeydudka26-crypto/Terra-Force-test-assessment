'use client';

import { CarsAPI } from '@/src/api/Cars';
import { useRouter } from 'next/navigation';
import { DataGrid } from '@/src/components/DataGrid/DataGrid';
import { useQuery } from '@tanstack/react-query';
import useFilters from '@/src/components/DataGrid/hooks/useFilters';
import usePage from '@/src/components/DataGrid/hooks/usePage';
import useSort from '@/src/components/DataGrid/hooks/useSort';
import { Box, Typography, Container } from '@mui/material';
import { CreateButton, EditIconButton, DeleteIconButton } from '@/src/components/ui/Buttons';
import { useConfirm } from '@/src/providers/ConfirmProvider';
import { useSnackbar } from '@/src/providers/SnackbarProvider';

export default function CarsPage() {
  const { filters, setAllFilters } = useFilters();
  const { page, limit, setPageAndLimit, resetPage } = usePage();
  const { sort, setAllSort } = useSort();

  const router = useRouter();
  const { confirm } = useConfirm();
  const { showSnackbar } = useSnackbar();

  const { data, refetch } = useQuery({
    queryKey: ['cars', { filters, page, limit, sort }],
    queryFn: () => CarsAPI.list({ filters, sort, page, limit }),
    staleTime: 5000,
  });

  return (
    <Container maxWidth="lg">
      <Box className="mb-4 flex justify-between items-center">
        <Typography variant="h4" className="font-semibold">
          Cars Page
        </Typography>
        <CreateButton href="/cars/create">Create</CreateButton>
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
          { field: 'model', headerName: 'Model', width: 150 },
          {
            field: 'manufacturer',
            headerName: 'Manufacturer',
            width: 150,
            valueGetter: (_, row) => row.manufacturer.name,
          },
          {
            field: 'dealer',
            headerName: 'Dealer',
            width: 150,
            valueGetter: (_, row) => row.dealer.name,
          },
          { field: 'year', headerName: 'Year', width: 80 },
          { field: 'price', headerName: 'Price (USD)', width: 120 },
          { field: 'status', headerName: 'Status', width: 120 },
          {
            field: 'actions',
            headerName: 'Actions',
            width: 150,
            sortable: false,
            filterable: false,
            renderCell: (params) => (
              <Box className="flex gap-1">
                <EditIconButton onClick={() => router.push(`/cars/${params.row.id}`)} />
                <DeleteIconButton
                  onClick={async () => {
                    if (await confirm('Delete Car', 'Delete this Car?')) {
                      try {
                        await CarsAPI.delete(params.row.id);
                        refetch();
                      } catch {
                        showSnackbar("Can't delete Car! Maybe it has relations.");
                      }
                    }
                  }}
                />
              </Box>
            ),
          },
        ]}
      />
    </Container>
  );
}
