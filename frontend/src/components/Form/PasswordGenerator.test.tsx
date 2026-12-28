import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { PasswordGenerator, PasswordStrength } from './PasswordGenerator';

describe('PasswordGenerator', () => {
  it('generates a password when clicked', async () => {
    const user = userEvent.setup();
    const onGenerate = vi.fn();
    render(<PasswordGenerator label="Generate password" onGenerate={onGenerate} />);

    await user.click(screen.getByRole('button', { name: 'Generate password' }));

    expect(onGenerate).toHaveBeenCalledOnce();
    expect(onGenerate.mock.calls[0][0]).toHaveLength(16);
  });
});

describe('PasswordStrength', () => {
  it('renders correctly', () => {
    render(<PasswordStrength label="Strength" password="password123" />);
    expect(screen.getByText('Strength')).toBeInTheDocument();
  });
});
