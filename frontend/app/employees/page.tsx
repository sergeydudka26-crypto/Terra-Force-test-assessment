'use client';

import { useRouter } from 'next/navigation';
import { DataGrid } from '@/src/components/DataGrid/DataGrid';
import useFilters from '@/src/components/DataGrid/hooks/useFilters';
import usePage from '@/src/components/DataGrid/hooks/usePage';
import useSort from '@/src/components/DataGrid/hooks/useSort';
import { EmployeesAPI } from '@/src/api/Employees';
import { useTranslations } from 'next-intl';
import { Box, Container } from '@mui/material';
import IconButton from '@/src/components/IconButtons/IconButton';
import { useConfirm } from '@/src/providers/ConfirmProvider';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import { useQuery } from '@tanstack/react-query';

export default function EmployeesPage() {
  const t = useTranslations('frontend');
  const buttonT = useTranslations('button');
  const statusT = useTranslations('enum');

  const { confirm } = useConfirm();
  const { showSnackbar } = useSnackbar();

  const { filters, setAllFilters } = useFilters();
  const { page, limit, setPageAndLimit, resetPage } = usePage();
  const { sort, setAllSort } = useSort();

  const router = useRouter();

  const { data, refetch, isLoading } = useQuery({
    queryKey: ['employees', { filters, page, limit, sort }],
    queryFn: () => EmployeesAPI.list({ filters, sort, page, limit }),
    staleTime: 5000,
  });

  return (
    <Container maxWidth="lg">
      <DataGrid
        title={t('employees.page.list')}
        createHref="/employees/create"
        rows={data?.data ?? []}
        rowCount={data?.total ?? 0}
        filters={filters}
        sort={sort}
        page={page}
        limit={limit}
        loading={isLoading}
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
          { field: 'first_name', headerName: t('employees.fields.first_name'), width: 150 },
          { field: 'last_name', headerName: t('employees.fields.last_name'), width: 150 },
          { field: 'email', headerName: t('employees.fields.email'), width: 200 },
          {
            field: 'dealer',
            headerName: t('employees.fields.dealer'),
            width: 150,
            valueGetter: (_, row) => row.dealer?.name ?? '',
          },
          {
            field: 'status',
            headerName: t('employees.fields.status'),
            width: 150,
            renderCell: (params) =>
              params.row.status && statusT(`employee_status.${params.row.status}`),
          },
          {
            field: 'actions',
            headerName: t('employees.fields.actions'),
            width: 200,
            sortable: false,
            filterable: false,
            renderCell: (params) => (
              <Box sx={{ display: 'flex', gap: 1 }}>
                <IconButton
                  variant="edit"
                  label={`${buttonT('edit')} ${params.row.first_name} ${params.row.last_name}`}
                  onClick={() => router.push(`/employees/${params.row.id}`)}
                />
                <IconButton
                  variant="delete"
                  label={`${buttonT('delete')} ${params.row.first_name} ${params.row.last_name}`}
                  onClick={async () => {
                    if (
                      await await confirm(
                        t('confirm.delete_employee.title'),
                        t('confirm.delete_employee.message'),
                      )
                    ) {
                      try {
                        await EmployeesAPI.delete(params.row.id);
                        refetch();
                        showSnackbar(t('toast.deleted'), 'success');
                      } catch {
                        showSnackbar(t('error.server_error'), 'error');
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
