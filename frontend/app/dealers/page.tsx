'use client';

import { useRouter } from 'next/navigation';
import { DataGrid } from '@/src/components/DataGrid/DataGrid';
import useFilters from '@/src/components/DataGrid/hooks/useFilters';
import usePage from '@/src/components/DataGrid/hooks/usePage';
import useSort from '@/src/components/DataGrid/hooks/useSort';
import { DealersAPI } from '@/src/api/Dealers';
import { useTranslations } from 'next-intl';
import { Box, Container } from '@mui/material';
import IconButton from '@/src/components/IconButtons/IconButton';
import { useConfirm } from '@/src/providers/ConfirmProvider';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import { useQuery } from '@tanstack/react-query';

export default function DealersPage() {
  const t = useTranslations('frontend');
  const buttonT = useTranslations('button');

  const { filters, setAllFilters } = useFilters();
  const { page, limit, setPageAndLimit, resetPage } = usePage();
  const { sort, setAllSort } = useSort();

  const router = useRouter();
  const { confirm } = useConfirm();
  const { showSnackbar } = useSnackbar();

  const { data, refetch, isLoading } = useQuery({
    queryKey: ['dealers', { filters, page, limit, sort }],
    queryFn: () => DealersAPI.list({ filters, sort, page, limit }),
    staleTime: 5000,
  });

  return (
    <Container maxWidth="lg">
      <DataGrid
        title={t('dealers.page.list')}
        createHref="/dealers/create"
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
          { field: 'name', headerName: t('dealers.fields.name'), width: 200 },
          { field: 'country', headerName: t('dealers.fields.country'), width: 100 },
          { field: 'city', headerName: t('dealers.fields.city'), width: 100 },
          {
            field: 'cars_count',
            headerName: t('dealers.fields.cars'),
            width: 100,
            type: 'number',
          },
          {
            field: 'employees_count',
            headerName: t('dealers.fields.employees'),
            width: 100,
            type: 'number',
          },
          {
            field: 'actions',
            headerName: t('dealers.fields.actions'),
            width: 150,
            sortable: false,
            filterable: false,
            renderCell: (params) => (
              <Box className="flex gap-1">
                <IconButton
                  variant="edit"
                  label={`${buttonT('edit')} ${params.row.name}`}
                  onClick={() => router.push(`/dealers/${params.row.id}`)}
                />
                <IconButton
                  variant="delete"
                  label={`${buttonT('delete')} ${params.row.name}`}
                  onClick={async () => {
                    if (
                      await confirm(
                        t('confirm.delete_dealer.title'),
                        t('confirm.delete_dealer.message'),
                      )
                    ) {
                      try {
                        await DealersAPI.delete(params.row.id);
                        refetch();
                        showSnackbar(t('toast.deleted'), 'success');
                      } catch {
                        showSnackbar(t('dealers.error.delete'), 'error');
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
