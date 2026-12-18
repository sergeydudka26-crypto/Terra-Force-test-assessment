'use client';

import { useRouter } from 'next/navigation';
import { DataGrid } from '@/src/components/DataGrid/DataGrid';
import { Dealer } from '@/src/types/Dealer';
import { useEffect, useState } from 'react';
import useFilters from '@/src/components/DataGrid/hooks/useFilters';
import usePage from '@/src/components/DataGrid/hooks/usePage';
import useSort from '@/src/components/DataGrid/hooks/useSort';
import { DealersAPI } from '@/src/api/Dealers';
import { Box, Typography, Container } from '@mui/material';
import { CreateButton, EditIconButton, DeleteIconButton } from '@/src/components/ui/Buttons';
import { useConfirm } from '@/src/providers/ConfirmProvider';
import { useSnackbar } from '@/src/providers/SnackbarProvider';

export default function DealersPage() {
  const [dealers, setDealers] = useState<Dealer[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [refresh, setRefresh] = useState(false);

  const { filters, setAllFilters } = useFilters();
  const { page, limit, setPageAndLimit, resetPage } = usePage();
  const { sort, setAllSort } = useSort();

  const router = useRouter();
  const { confirm } = useConfirm();
  const { showSnackbar } = useSnackbar();

  useEffect(() => {
    const fetchData = async () => {
      const response = await DealersAPI.list({ filters, sort, page, limit });

      setDealers(response.data);
      setTotal(response.total);
    };

    fetchData();
  }, [filters, page, limit, sort, refresh]);

  return (
    <Container maxWidth="lg">
      <Box className="mb-4 flex justify-between items-center">
        <Typography variant="h4" className="font-semibold">
          Dealers Page
        </Typography>
        <CreateButton href="/dealers/create">Create</CreateButton>
      </Box>

      <DataGrid
        rows={dealers}
        rowCount={total}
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
          { field: 'name', headerName: 'Name', width: 200 },
          { field: 'country', headerName: 'Country', width: 100 },
          { field: 'city', headerName: 'City', width: 100 },
          {
            field: 'cars_count',
            headerName: 'Cars',
            width: 100,
            type: 'number',
          },
          {
            field: 'employees_count',
            headerName: 'Employees',
            width: 100,
            type: 'number',
          },
          {
            field: 'actions',
            headerName: 'Actions',
            width: 150,
            sortable: false,
            filterable: false,
            renderCell: (params) => (
              <Box className="flex gap-1">
                <EditIconButton onClick={() => router.push(`/dealers/${params.row.id}`)} />
                <DeleteIconButton
                  onClick={async () => {
                    if (await confirm('Delete Dealer', 'Delete this dealer?')) {
                      try {
                        await DealersAPI.delete(params.row.id);
                        setRefresh((current) => !current);
                      } catch {
                        showSnackbar("Can't delete dealer! Maybe it has relations.");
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
