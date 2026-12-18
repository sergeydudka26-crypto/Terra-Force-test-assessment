'use client';

import { useRouter } from 'next/navigation';
import { DataGrid } from '@/src/components/DataGrid/DataGrid';
import { useEffect, useState } from 'react';
import useFilters from '@/src/components/DataGrid/hooks/useFilters';
import usePage from '@/src/components/DataGrid/hooks/usePage';
import useSort from '@/src/components/DataGrid/hooks/useSort';
import { User } from '@/src/types/User';
import { UsersAPI } from '@/src/api/Users';
import { Box, Typography, Container } from '@mui/material';
import { CreateButton, EditIconButton, DeleteIconButton } from '@/src/components/ui/Buttons';
import { useConfirm } from '@/src/providers/ConfirmProvider';
import { useSnackbar } from '@/src/providers/SnackbarProvider';

export default function UsersPage() {
  const { confirm } = useConfirm();
  const { showSnackbar } = useSnackbar();
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [refresh, setRefresh] = useState(false);

  const { filters, setAllFilters } = useFilters();
  const { page, limit, setPageAndLimit, resetPage } = usePage();
  const { sort, setAllSort } = useSort();

  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      const response = await UsersAPI.list({ filters, sort, page, limit });

      setUsers(response.data);
      setTotal(response.total);
    };

    fetchData();
  }, [filters, page, limit, sort, refresh]);

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          Users
        </Typography>
        <CreateButton href="/users/create">Create</CreateButton>
      </Box>

      <DataGrid
        rows={users}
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
          { field: 'email', headerName: 'Email', width: 200 },
          { field: 'employee_id', headerName: 'Employee ID', width: 120 },
          { field: 'created_at', headerName: 'Created At', width: 150 },
          { field: 'updated_at', headerName: 'Updated At', width: 150 },
          {
            field: 'actions',
            headerName: 'Actions',
            width: 200,
            sortable: false,
            filterable: false,
            renderCell: (params) => (
              <Box sx={{ display: 'flex', gap: 1 }}>
                <EditIconButton onClick={() => router.push(`/users/${params.row.id}`)} />
                <DeleteIconButton
                  onClick={async () => {
                    if (await confirm('Delete User', 'Delete this user?')) {
                      try {
                        await UsersAPI.delete(params.row.id);
                        setRefresh((current) => !current);
                      } catch {
                        showSnackbar('Failed to delete user', 'error');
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
