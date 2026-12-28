import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useParams } from 'next/navigation';
import { http, HttpResponse } from 'msw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import UserEditPage from './page';
import { renderWithProviders } from '@/src/test/renderWithProviders';
import { server } from '@/src/test/server';
import { employeeFixture, userFixture } from '@/src/test/fixtures';

describe('UserEditPage', () => {
  beforeEach(() => {
    vi.mocked(useParams).mockReturnValue({ id: '1' });
  });

  afterEach(() => {
    vi.mocked(useParams).mockReturnValue({});
  });

  it('generates matching passwords and submits the selected employee relation without confirmation', async () => {
    const user = userEvent.setup();
    let submittedPayload: unknown;

    server.use(
      http.get('*/users/1', () => HttpResponse.json({ data: userFixture })),
      http.get('*/employees', () =>
        HttpResponse.json({ data: [employeeFixture], meta: { total: 1 } }),
      ),
      http.put('*/users/1', async ({ request }) => {
        submittedPayload = await request.json();
        return HttpResponse.json({ data: userFixture });
      }),
    );

    renderWithProviders(<UserEditPage />);

    await screen.findByRole('textbox', { name: 'Name' });
    const passwordInput = screen.getByLabelText<HTMLInputElement>(/^New Password/);
    const confirmationInput = screen.getByLabelText<HTMLInputElement>(/^Confirm Password/);

    await user.click(screen.getByRole('button', { name: 'Generate password' }));

    expect(passwordInput).toHaveValue(confirmationInput.value);
    expect(passwordInput.value).toHaveLength(16);

    await user.click(screen.getByRole('combobox', { name: 'Employee' }));
    await user.click(await screen.findByRole('option', { name: 'No employee' }));
    await user.click(screen.getByRole('button', { name: 'Update' }));

    await waitFor(() => {
      expect(submittedPayload).toEqual({
        name: userFixture.name,
        email: userFixture.email,
        password: passwordInput.value,
        employee_id: null,
      });
    });
  });
});
