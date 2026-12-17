import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CreateButton, EditIconButton, DeleteIconButton } from './Buttons';

describe('Buttons', () => {
  it('renders CreateButton correctly', () => {
    render(<CreateButton href="/test">Create</CreateButton>);
    const button = screen.getByRole('link', { name: /create/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('href', '/test');
  });

  it('renders EditIconButton and calls onClick', () => {
    const onClick = vi.fn();
    render(<EditIconButton onClick={onClick} />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders DeleteIconButton and calls onClick', () => {
    const onClick = vi.fn();
    render(<DeleteIconButton onClick={onClick} />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
