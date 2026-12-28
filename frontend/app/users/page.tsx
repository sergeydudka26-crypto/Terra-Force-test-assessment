'use client';

import { useRouter } from 'next/navigation';
import { DataGrid } from '@/src/components/DataGrid/DataGrid';
import useFilters from '@/src/components/DataGrid/hooks/useFilters';
import usePage from '@/src/components/DataGrid/hooks/usePage';
import useSort from '@/src/components/DataGrid/hooks/useSort';
import { UsersAPI } from '@/src/api/Users';
import { Box, Container } from '@mui/material';
import IconButton from '@/src/components/IconButtons/IconButton';
import { useConfirm } from '@/src/providers/ConfirmProvider';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import DateCell from '@/src/components/DataGrid/DateCell';
import { useTranslations } from 'next-intl';
import { useQuery } from '@tanstack/react-query';

export default function UsersPage() {
  const { confirm } = useConfirm();
  const { showSnackbar } = useSnackbar();
  const t = useTranslations('frontend');
  const buttonT = useTranslations('button');

  const router = useRouter();

  const { filters, setAllFilters } = useFilters();
  const { page, limit, setPageAndLimit, resetPage } = usePage();
  const { sort, setAllSort } = useSort();

  const { data, refetch, isLoading } = useQuery({
    queryKey: ['users', { filters, page, limit, sort }],
    queryFn: () => UsersAPI.list({ filters, sort, page, limit }),
    staleTime: 5000,
  });

  return (
    <Container maxWidth="lg">
      <DataGrid
        title={t('users.page.list')}
        createHref="/users/create"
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
          { field: 'id', headerName: t('datagrid.header.id'), width: 50 },
          { field: 'name', headerName: t('datagrid.header.name'), width: 200 },
          { field: 'email', headerName: t('datagrid.header.email'), width: 200 },
          { field: 'employee_id', headerName: t('datagrid.header.employee_id'), width: 120 },
          {
            field: 'created_at',
            headerName: t('datagrid.header.created_at'),
            width: 150,
            renderCell: (params) => <DateCell value={params.row.created_at} />,
          },
          {
            field: 'updated_at',
            headerName: t('datagrid.header.updated_at'),
            width: 150,
            renderCell: (params) => <DateCell value={params.row.updated_at} />,
          },
          {
            field: 'actions',
            headerName: t('datagrid.header.actions'),
            width: 200,
            sortable: false,
            filterable: false,
            renderCell: (params) => (
              <Box className="flex gap-1">
                <IconButton
                  variant="edit"
                  label={`${buttonT('edit')} ${params.row.name}`}
                  onClick={() => router.push(`/users/${params.row.id}`)}
                />
                <IconButton
                  variant="delete"
                  label={`${buttonT('delete')} ${params.row.name}`}
                  onClick={async () => {
                    if (
                      await confirm(
                        t('confirm.delete_user.title'),
                        t('confirm.delete_user.message'),
                      )
                    ) {
                      try {
                        await UsersAPI.delete(params.row.id);
                        refetch();
                        showSnackbar(t('toast.deleted'), 'success');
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
