'use client';

import { useRouter } from 'next/navigation';
import { DataGrid } from '@/src/components/DataGrid/DataGrid';
import useFilters from '@/src/components/DataGrid/hooks/useFilters';
import usePage from '@/src/components/DataGrid/hooks/usePage';
import useSort from '@/src/components/DataGrid/hooks/useSort';
import { ManufacturersAPI } from '@/src/api/Manufacturers';
import { useTranslations } from 'next-intl';
import { Box, Container } from '@mui/material';
import IconButton from '@/src/components/IconButtons/IconButton';
import { useConfirm } from '@/src/providers/ConfirmProvider';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import { useQuery } from '@tanstack/react-query';

export default function ManufacturersPage() {
  const t = useTranslations('frontend');
  const buttonT = useTranslations('button');
  const { confirm } = useConfirm();
  const { showSnackbar } = useSnackbar();

  const { filters, setAllFilters } = useFilters();
  const { page, limit, setPageAndLimit, resetPage } = usePage();
  const { sort, setAllSort } = useSort();

  const router = useRouter();

  const { data, refetch, isLoading } = useQuery({
    queryKey: ['manufacturers', { filters, page, limit, sort }],
    queryFn: () => ManufacturersAPI.list({ filters, sort, page, limit }),
    staleTime: 5000,
  });

  return (
    <Container maxWidth="lg">
      <DataGrid
        title={t('manufacturers.page.list')}
        createHref="/manufacturers/create"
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
          { field: 'name', headerName: t('manufacturers.fields.name'), width: 100 },
          { field: 'country', headerName: t('manufacturers.fields.country'), width: 100 },
          {
            field: 'cars_count',
            headerName: t('manufacturers.fields.cars'),
            width: 100,
            type: 'number',
          },
          {
            field: 'dealers_count',
            headerName: t('manufacturers.fields.dealers'),
            width: 100,
            type: 'number',
          },
          {
            field: 'actions',
            headerName: t('manufacturers.fields.actions'),
            width: 150,
            sortable: false,
            filterable: false,
            renderCell: (params) => (
              <Box sx={{ display: 'flex', gap: 1 }}>
                <IconButton
                  variant="edit"
                  label={`${buttonT('edit')} ${params.row.name}`}
                  onClick={() => router.push(`/manufacturers/${params.row.id}`)}
                />
                <IconButton
                  variant="delete"
                  label={`${buttonT('delete')} ${params.row.name}`}
                  onClick={async () => {
                    if (
                      await confirm(
                        t('confirm.delete_manufacturer.title'),
                        t('confirm.delete_manufacturer.message'),
                      )
                    ) {
                      try {
                        await ManufacturersAPI.delete(params.row.id);
                        refetch();
                        showSnackbar(t('toast.deleted'), 'success');
                      } catch {
                        showSnackbar(t('error.cannot_delete_manufacturer'), 'error');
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
