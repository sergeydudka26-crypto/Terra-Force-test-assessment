import { Meta, StoryObj } from '@storybook/react';
import { DataGrid } from './DataGrid';
import type { Row } from './DataGrid';

const meta = {
  title: 'DataGrid/DataGrid',
  component: DataGrid,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof DataGrid>;

export default meta;

export const Default: StoryObj<typeof DataGrid> = {
  args: {
    rows: [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Doe', email: 'jane@example.com' },
    ],
    rowCount: 2,
    columns: [
      { field: 'name', headerName: 'Name' },
      { field: 'email', headerName: 'Email' },
    ],
    filters: {},
    sort: {},
    page: 1,
    limit: 10,
    onFilterChange: () => {},
    onSortChange: () => {},
    onPaginationChange: () => {},
    loading: false,
    getRowId: (row: unknown) => (row as Row).id,
  },
};
