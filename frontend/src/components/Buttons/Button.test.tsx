import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { FormEvent } from 'react';
import { describe, expect, it, vi } from 'vitest';
import Button from './Button';
import { renderWithProviders } from '@/src/test/renderWithProviders';

describe('Button', () => {
  it('renders create as a submit button by default', () => {
    renderWithProviders(<Button variant="create" />);

    expect(screen.getByRole('button', { name: 'Create' })).toHaveAttribute('type', 'submit');
  });

  it('renders create as a link when an href is provided', () => {
    renderWithProviders(<Button variant="create" href="/users/create" />);

    expect(screen.getByRole('link', { name: 'Create' })).toHaveAttribute('href', '/users/create');
  });

  it('submits the containing form for the update variant', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: FormEvent<HTMLFormElement>) => event.preventDefault());
    renderWithProviders(
      <form onSubmit={onSubmit}>
        <Button variant="update" />
      </form>,
    );

    const button = screen.getByRole('button', { name: 'Update' });
    expect(button).toHaveAttribute('type', 'submit');
    await user.click(button);
    expect(onSubmit).toHaveBeenCalledOnce();
  });
});
