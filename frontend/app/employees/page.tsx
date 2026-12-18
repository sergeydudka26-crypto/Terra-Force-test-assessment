'use client';

import { useRouter } from 'next/navigation';
import { DataGrid } from '@/src/components/DataGrid/DataGrid';
import { useEffect, useState } from 'react';
import useFilters from '@/src/components/DataGrid/hooks/useFilters';
import usePage from '@/src/components/DataGrid/hooks/usePage';
import useSort from '@/src/components/DataGrid/hooks/useSort';
import { Employee } from '@/src/types/Employee';
import { EmployeesAPI } from '@/src/api/Employees';
import { Box, Typography, Container } from '@mui/material';
import { CreateButton, EditIconButton, DeleteIconButton } from '@/src/components/ui/Buttons';
import { useConfirm } from '@/src/providers/ConfirmProvider';
import { useSnackbar } from '@/src/providers/SnackbarProvider';

export default function EmployeesPage() {
  const { confirm } = useConfirm();
  const { showSnackbar } = useSnackbar();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [refresh, setRefresh] = useState(false);

  const { filters, setAllFilters } = useFilters();
  const { page, limit, setPageAndLimit, resetPage } = usePage();
  const { sort, setAllSort } = useSort();

  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      const response = await EmployeesAPI.list({ filters, sort, page, limit });

      setEmployees(response.data);
      setTotal(response.total);
    };

    fetchData();
  }, [filters, page, limit, sort, refresh]);

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          Employees
        </Typography>
        <CreateButton href="/employees/create">Create</CreateButton>
      </Box>

      <DataGrid
        rows={employees}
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
          { field: 'first_name', headerName: 'First Name', width: 150 },
          { field: 'last_name', headerName: 'Last Name', width: 150 },
          { field: 'email', headerName: 'Email', width: 200 },
          {
            field: 'dealer',
            headerName: 'Dealer',
            width: 150,
            valueGetter: (_, row) => row.dealer?.name ?? '',
          },
          { field: 'status', headerName: 'Status', width: 150 },
          {
            field: 'actions',
            headerName: 'Actions',
            width: 200,
            sortable: false,
            filterable: false,
            renderCell: (params) => (
              <Box sx={{ display: 'flex', gap: 1 }}>
                <EditIconButton onClick={() => router.push(`/employees/${params.row.id}`)} />
                <DeleteIconButton
                  onClick={async () => {
                    if (await confirm('Delete Employee', 'Delete this employee?')) {
                      try {
                        await EmployeesAPI.delete(params.row.id);
                        setRefresh((current) => !current);
                      } catch {
                        showSnackbar('Failed to delete employee', 'error');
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
