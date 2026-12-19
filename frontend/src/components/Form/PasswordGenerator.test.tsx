import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { PasswordGenerator, PasswordStrength } from './PasswordGenerator';

describe('PasswordGenerator', () => {
  it('calls onGenerate when clicked', () => {
    const onGenerate = vi.fn();
    render(<PasswordGenerator onGenerate={onGenerate} />);
    fireEvent.click(screen.getByText('Generate'));
    expect(onGenerate).toHaveBeenCalled();
  });
});

describe('PasswordStrength', () => {
  it('renders correctly', () => {
    render(<PasswordStrength password="password123" />);
    expect(screen.getByText('Strength')).toBeInTheDocument();
  });
});
