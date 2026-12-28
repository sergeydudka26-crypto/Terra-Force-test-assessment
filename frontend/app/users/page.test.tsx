import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { beforeEach, describe, expect, it } from 'vitest';
import UsersPage from './page';
import { renderWithProviders } from '@/src/test/renderWithProviders';
import { server } from '@/src/test/server';
import { router } from '@/src/test/navigationMock';
import { userFixture } from '@/src/test/fixtures';

describe('UsersPage', () => {
  beforeEach(() => {
    router.push.mockClear();
  });

  it('opens the selected user rather than a manufacturer', async () => {
    const user = userEvent.setup();

    server.use(
      http.get('*/users', () => HttpResponse.json({ data: [userFixture], meta: { total: 1 } })),
    );

    renderWithProviders(<UsersPage />);

    await user.click(await screen.findByRole('button', { name: 'Edit John Doe' }));

    expect(router.push).toHaveBeenCalledWith('/users/1');
  });
});
