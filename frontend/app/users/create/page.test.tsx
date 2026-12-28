import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import UserCreatePage from './page';
import { renderWithProviders } from '@/src/test/renderWithProviders';
import { server } from '@/src/test/server';
import { employeeFixture, userFixture } from '@/src/test/fixtures';

describe('UserCreatePage', () => {
  it('uses translated labels and the shared create button, and omits confirm_password from the API payload', async () => {
    const user = userEvent.setup();
    let submittedPayload: unknown;

    server.use(
      http.get('*/employees', () =>
        HttpResponse.json({ data: [employeeFixture], meta: { total: 1 } }),
      ),
      http.post('*/users', async ({ request }) => {
        submittedPayload = await request.json();
        return HttpResponse.json({ data: userFixture }, { status: 201 });
      }),
    );

    renderWithProviders(<UserCreatePage />);

    await user.type(await screen.findByRole('textbox', { name: 'Name' }), 'New User');
    await user.type(screen.getByRole('textbox', { name: 'Email' }), 'new@example.com');
    await user.type(screen.getByLabelText(/^Password/), 'strong-password');
    await user.type(screen.getByLabelText(/^Confirm Password/), 'strong-password');
    await user.click(screen.getByRole('combobox', { name: 'Employee' }));
    await user.click(await screen.findByRole('option', { name: 'John Doe' }));
    expect(screen.getByRole('button', { name: 'Create' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Create' }));

    await waitFor(() => {
      expect(submittedPayload).toEqual({
        name: 'New User',
        email: 'new@example.com',
        password: 'strong-password',
        employee_id: 1,
      });
    });
  }, 15000);

  it('generates matching password and confirmation values', async () => {
    const user = userEvent.setup();

    server.use(
      http.get('*/employees', () =>
        HttpResponse.json({ data: [employeeFixture], meta: { total: 1 } }),
      ),
    );

    renderWithProviders(<UserCreatePage />);

    const passwordInput = await screen.findByLabelText<HTMLInputElement>(/^Password/);
    const confirmationInput = screen.getByLabelText<HTMLInputElement>(/^Confirm Password/);

    await user.click(screen.getByRole('button', { name: 'Generate password' }));

    expect(passwordInput).toHaveValue(confirmationInput.value);
    expect(passwordInput.value).toHaveLength(16);
  });

  it('rejects a password confirmation mismatch without submitting', async () => {
    const user = userEvent.setup();
    let submitted = false;

    server.use(
      http.get('*/employees', () =>
        HttpResponse.json({ data: [employeeFixture], meta: { total: 1 } }),
      ),
      http.post('*/users', () => {
        submitted = true;
        return HttpResponse.json({ data: userFixture }, { status: 201 });
      }),
    );

    renderWithProviders(<UserCreatePage />);

    await user.type(await screen.findByRole('textbox', { name: 'Name' }), 'New User');
    await user.type(screen.getByRole('textbox', { name: 'Email' }), 'new@example.com');
    await user.type(screen.getByLabelText(/^Password/), 'strong-password');
    await user.type(screen.getByLabelText(/^Confirm Password/), 'different-password');
    await user.click(screen.getByRole('button', { name: 'Create' }));

    expect(await screen.findByText('Passwords do not match.')).toBeInTheDocument();
    expect(submitted).toBe(false);
  }, 15000);
});
