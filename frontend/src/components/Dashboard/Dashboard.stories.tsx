import { Suspense } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { http, HttpResponse } from 'msw';
import {
  carFixture,
  dealerFixture,
  employeeFixture,
  manufacturerFixture,
  saleFixture,
} from '@/src/test/fixtures';
import { LastSales } from './LastSales';
import { Statistics } from './Statistics';

const baseUrl = 'http://127.0.0.1:8000/api/v1';

const dashboardHandlers = [
  http.get(`${baseUrl}/sales`, () =>
    HttpResponse.json({ data: [saleFixture], meta: { total: 1 } }),
  ),
  http.get(`${baseUrl}/cars`, () => HttpResponse.json({ data: [carFixture], meta: { total: 1 } })),
  http.get(`${baseUrl}/manufacturers`, () =>
    HttpResponse.json({ data: [manufacturerFixture], meta: { total: 1 } }),
  ),
  http.get(`${baseUrl}/dealers`, () =>
    HttpResponse.json({ data: [dealerFixture], meta: { total: 1 } }),
  ),
  http.get(`${baseUrl}/employees`, () =>
    HttpResponse.json({ data: [employeeFixture], meta: { total: 1 } }),
  ),
];

const emptyDashboardHandlers = [
  http.get(`${baseUrl}/sales`, () => HttpResponse.json({ data: [], meta: { total: 0 } })),
  http.get(`${baseUrl}/cars`, () => HttpResponse.json({ data: [], meta: { total: 0 } })),
  http.get(`${baseUrl}/manufacturers`, () => HttpResponse.json({ data: [], meta: { total: 0 } })),
  http.get(`${baseUrl}/dealers`, () => HttpResponse.json({ data: [], meta: { total: 0 } })),
  http.get(`${baseUrl}/employees`, () => HttpResponse.json({ data: [], meta: { total: 0 } })),
];

const errorDashboardHandlers = [
  http.get(`${baseUrl}/sales`, () =>
    HttpResponse.json({ message: 'Unable to load sales.' }, { status: 500 }),
  ),
  http.get(`${baseUrl}/cars`, () =>
    HttpResponse.json({ message: 'Unable to load cars.' }, { status: 500 }),
  ),
  http.get(`${baseUrl}/manufacturers`, () =>
    HttpResponse.json({ message: 'Unable to load manufacturers.' }, { status: 500 }),
  ),
  http.get(`${baseUrl}/dealers`, () =>
    HttpResponse.json({ message: 'Unable to load dealers.' }, { status: 500 }),
  ),
  http.get(`${baseUrl}/employees`, () =>
    HttpResponse.json({ message: 'Unable to load employees.' }, { status: 500 }),
  ),
];

const meta = {
  title: 'Components/Dashboard/LastSales',
  component: LastSales,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof LastSales>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: { msw: { handlers: dashboardHandlers } },
  render: () => (
    <Suspense fallback={<p>Loading</p>}>
      <LastSales />
    </Suspense>
  ),
};

export const Empty: Story = {
  parameters: { msw: { handlers: emptyDashboardHandlers } },
  render: () => (
    <Suspense fallback={<p>Loading</p>}>
      <LastSales />
    </Suspense>
  ),
};

export const Error: Story = {
  parameters: { msw: { handlers: errorDashboardHandlers } },
  render: () => (
    <Suspense fallback={<p>Loading</p>}>
      <LastSales />
    </Suspense>
  ),
};

export const StatisticsDefault: StoryObj<typeof Statistics> = {
  parameters: { msw: { handlers: dashboardHandlers } },
  render: () => (
    <Suspense fallback={<p>Loading</p>}>
      <Statistics />
    </Suspense>
  ),
};

export const StatisticsEmpty: StoryObj<typeof Statistics> = {
  parameters: { msw: { handlers: emptyDashboardHandlers } },
  render: () => (
    <Suspense fallback={<p>Loading</p>}>
      <Statistics />
    </Suspense>
  ),
};

export const StatisticsError: StoryObj<typeof Statistics> = {
  parameters: { msw: { handlers: errorDashboardHandlers } },
  render: () => (
    <Suspense fallback={<p>Loading</p>}>
      <Statistics />
    </Suspense>
  ),
};
