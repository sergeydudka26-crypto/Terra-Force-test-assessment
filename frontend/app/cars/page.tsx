'use client';

import { CarsAPI } from '@/src/api/Cars';
import { useRouter } from 'next/navigation';
import { DataGrid } from '@/src/components/DataGrid/DataGrid';
import { useQuery } from '@tanstack/react-query';
import useFilters from '@/src/components/DataGrid/hooks/useFilters';
import usePage from '@/src/components/DataGrid/hooks/usePage';
import useSort from '@/src/components/DataGrid/hooks/useSort';
import { useTranslations } from 'next-intl';
import { Box, Container } from '@mui/material';
import IconButton from '@/src/components/IconButtons/IconButton';
import { useConfirm } from '@/src/providers/ConfirmProvider';
import { useSnackbar } from '@/src/providers/SnackbarProvider';
import PriceCell from '@/src/components/DataGrid/PriceCell';
import { carStatusList } from '@/src/types/enums';

export default function CarsPage() {
  const t = useTranslations('frontend');
  const buttonT = useTranslations('button');
  const statusT = useTranslations('enum');

  const { filters, setAllFilters } = useFilters();
  const { page, limit, setPageAndLimit, resetPage } = usePage();
  const { sort, setAllSort } = useSort();

  const router = useRouter();
  const { confirm } = useConfirm();
  const { showSnackbar } = useSnackbar();

  const { data, refetch, isLoading } = useQuery({
    queryKey: ['cars', { filters, page, limit, sort }],
    queryFn: () => CarsAPI.list({ filters, sort, page, limit }),
    staleTime: 5000,
  });

  return (
    <Container maxWidth="lg">
      <DataGrid
        title={t('cars.page.list')}
        createHref="/cars/create"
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
          { field: 'model', headerName: t('cars.fields.model'), width: 150 },
          {
            field: 'manufacturer',
            headerName: t('cars.fields.manufacturer'),
            width: 150,
            valueGetter: (_, row) => row.manufacturer?.name,
          },
          {
            field: 'dealer',
            headerName: t('cars.fields.dealer'),
            width: 150,
            valueGetter: (_, row) => row.dealer?.name,
          },
          { field: 'year', headerName: t('cars.fields.year'), width: 80 },
          {
            field: 'price',
            headerName: t('cars.fields.price'),
            width: 120,
            renderCell: (params) => {
              return <PriceCell value={params.row.price}></PriceCell>;
            },
          },
          {
            field: 'status',
            headerName: t('cars.fields.status'),
            width: 120,
            valueGetter: (_, row) => row.status && statusT(`car_status.${row.status}`),
            filterable: false,
            filterValues: carStatusList.map((item) => ({ [item.enum]: statusT(item.label) })),
          },
          {
            field: 'actions',
            headerName: t('cars.fields.actions'),
            width: 150,
            sortable: false,
            filterable: false,
            renderCell: (params) => (
              <Box className="flex gap-1">
                <IconButton
                  variant="edit"
                  label={`${buttonT('edit')} ${params.row.model}`}
                  onClick={() => router.push(`/cars/${params.row.id}`)}
                />
                <IconButton
                  variant="delete"
                  label={`${buttonT('delete')} ${params.row.model}`}
                  onClick={async () => {
                    if (
                      await confirm(t('confirm.delete_car.title'), t('confirm.delete_car.message'))
                    ) {
                      try {
                        await CarsAPI.delete(params.row.id);
                        showSnackbar(t('toast.deleted'), 'success');
                        refetch();
                      } catch {
                        showSnackbar(t('error.cannot_delete_car'), 'error');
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
