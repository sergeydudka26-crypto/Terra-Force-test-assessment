import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import IconButton from './IconButton';
import { renderWithProviders } from '@/src/test/renderWithProviders';

describe('IconButton', () => {
  it('renders the edit variant with an accessible label and invokes its action', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    renderWithProviders(<IconButton variant="edit" onClick={onClick} />);

    const button = screen.getByRole('button', { name: 'Edit' });
    expect(button).toHaveAttribute('title', 'Edit');
    await user.click(button);

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('renders the delete variant with its translated accessible label and action', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    renderWithProviders(<IconButton variant="delete" onClick={onClick} />);

    const button = screen.getByRole('button', { name: 'Delete' });
    expect(button).toHaveAttribute('title', 'Delete');
    await user.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('exposes the selected theme variant as pressed', () => {
    renderWithProviders(<IconButton variant="theme-dark" selected onClick={() => {}} />);

    expect(screen.getByRole('button', { name: 'Dark theme' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('supports a contextual accessible label for row actions', () => {
    renderWithProviders(<IconButton variant="edit" label="Edit Toyota" onClick={() => {}} />);

    expect(screen.getByRole('button', { name: 'Edit Toyota' })).toHaveAttribute(
      'title',
      'Edit Toyota',
    );
  });
});
