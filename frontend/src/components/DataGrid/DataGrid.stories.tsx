import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { NextIntlClientProvider } from 'next-intl';
import messages from '@/langs/en.json';
import { carFixture, saleFixture } from '@/src/test/fixtures';
import { DataGrid } from './DataGrid';
import { DataGridHeader } from './DataGridHeader';
import { DataGridPagination } from './DataGridPagination';
import DataGridPageHeader from './DataGridPageHeader';
import PriceCell from './PriceCell';
import DateCell from './DateCell';
import { Table, TableHead } from '@mui/material';

const meta = {
  title: 'DataGrid/DataGrid',
  component: DataGrid,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <NextIntlClientProvider locale="en" messages={messages}>
        <Story />
      </NextIntlClientProvider>
    ),
  ],
} satisfies Meta<typeof DataGrid>;

export default meta;

export const Default: StoryObj<typeof DataGrid> = {
  args: {
    title: 'Cars',
    createHref: '/cars/create',
    rows: [carFixture],
    rowCount: 1,
    columns: [
      { field: 'model', headerName: 'Model' },
      { field: 'vin', headerName: 'VIN' },
      {
        field: 'price',
        headerName: 'Price',
        renderCell: ({ row }) => <PriceCell value={(row as typeof carFixture).price} />,
      },
    ],
    filters: {},
    sort: {},
    page: 1,
    limit: 10,
    onFilterChange: () => {},
    onSortChange: () => {},
    onPaginationChange: () => {},
    loading: false,
    getRowId: (row) => (row as typeof carFixture).id,
  },
};

export const Loading: StoryObj<typeof DataGrid> = {
  ...Default,
  args: {
    ...Default.args,
    loading: true,
  },
};

export const Empty: StoryObj<typeof DataGrid> = {
  ...Default,
  args: {
    ...Default.args,
    rows: [],
    rowCount: 0,
  },
};

export const ManyRows: StoryObj<typeof DataGrid> = {
  ...Default,
  args: {
    ...Default.args,
    rows: Array.from({ length: 20 }, (_, index) => ({
      ...carFixture,
      id: index + 1,
      model: index % 2 === 0 ? carFixture.model : `${carFixture.model} ${index + 1}`,
    })),
    rowCount: 20,
  },
};

export const Header: StoryObj = {
  render: () => (
    <Table>
      <TableHead>
        <DataGridHeader
          columns={[
            { field: 'model', headerName: 'Model', filterable: true },
            { field: 'year', headerName: 'Year', type: 'number' },
            {
              field: 'color',
              headerName: 'Color',
              filterValues: [{ red: 'Red' }, { blue: 'Blue' }],
            },
          ]}
          filters={{ model: carFixture.model }}
          sort={{ year: 'desc' }}
          onFilterChange={() => undefined}
          onSortChange={() => undefined}
        />
      </TableHead>
    </Table>
  ),
};

export const Pagination: StoryObj = {
  render: () => (
    <DataGridPagination rowCount={20} page={2} limit={10} onPaginationChange={() => undefined} />
  ),
};

export const PageHeader: StoryObj = {
  render: () => <DataGridPageHeader title={carFixture.model} href="/cars/create" />,
};

export const PageHeaderLongText: StoryObj = {
  render: () => (
    <DataGridPageHeader
      title={`${carFixture.manufacturer.name} ${carFixture.model}`}
      href="/cars/create"
    />
  ),
};

export const Price: StoryObj = {
  render: () => <PriceCell value={carFixture.price} />,
};

export const PriceLongValue: StoryObj = {
  render: () => <PriceCell value={123456789} />,
};

export const Date: StoryObj = {
  render: () => <DateCell value={saleFixture.sold_at} />,
};
