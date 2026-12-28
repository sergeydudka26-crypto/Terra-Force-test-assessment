import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import EmployeeEditPage from './page';
import { employeeFixture, dealerFixture } from '@/src/test/fixtures';
import { renderWithProviders } from '@/src/test/renderWithProviders';
import { server } from '@/src/test/server';

describe('EmployeeEditPage', () => {
  it('formats the API hire date for the native date input', async () => {
    const employee = {
      ...employeeFixture,
      hire_date: '2019-03-15T00:00:00.000000Z',
    };

    server.use(
      http.get('*/employees/:id', () => HttpResponse.json({ data: employee })),
      http.get('*/dealers', () => HttpResponse.json({ data: [dealerFixture], meta: { total: 1 } })),
    );

    renderWithProviders(<EmployeeEditPage />);

    expect(await screen.findByLabelText('Hire Date')).toHaveValue('2019-03-15');
  });
});
