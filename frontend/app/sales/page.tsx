'use client';

import { SalesAPI } from '@/src/api/Sales';
import { DataGrid } from '@/src/components/DataGrid/DataGrid';
import { useQuery } from '@tanstack/react-query';
import useFilters from '@/src/components/DataGrid/hooks/useFilters';
import usePage from '@/src/components/DataGrid/hooks/usePage';
import useSort from '@/src/components/DataGrid/hooks/useSort';
import { useTranslations } from 'next-intl';
import { Container } from '@mui/material';
import PriceCell from '@/src/components/DataGrid/PriceCell';
import DateCell from '@/src/components/DataGrid/DateCell';

export default function SalesPage() {
  const t = useTranslations('frontend');
  const { filters, setAllFilters } = useFilters();
  const { page, limit, setPageAndLimit, resetPage } = usePage();
  const { sort, setAllSort } = useSort();

  const { data, isLoading } = useQuery({
    queryKey: ['sales', { filters, page, limit, sort }],
    queryFn: () => SalesAPI.list({ filters, sort, page, limit }),
    staleTime: 5000,
  });

  return (
    <Container maxWidth="lg">
      <DataGrid
        title={t('sales.page.list')}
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
          {
            field: 'car',
            headerName: t('sales.fields.car'),
            width: 200,
            valueGetter: (_, row) => row.car.model,
          },
          {
            field: 'dealer',
            headerName: t('sales.fields.dealer'),
            width: 200,
            valueGetter: (_, row) => row.dealer.name,
          },
          {
            field: 'employee',
            headerName: t('sales.fields.employee'),
            width: 200,
            valueGetter: (_, row) => `${row.employee.first_name} ${row.employee.last_name}`,
          },
          {
            field: 'list_price',
            headerName: t('sales.fields.list_price'),
            width: 120,
            renderCell: (params) => <PriceCell value={params.row.list_price} />,
          },
          {
            field: 'sold_price',
            headerName: t('sales.fields.sold_price'),
            width: 120,
            renderCell: (params) => <PriceCell value={params.row.sold_price} />,
          },
          {
            field: 'sold_at',
            headerName: t('sales.fields.sold_date'),
            width: 150,
            renderCell: (params) => <DateCell value={params.row.sold_at} />,
          },
        ]}
      />
    </Container>
  );
}
