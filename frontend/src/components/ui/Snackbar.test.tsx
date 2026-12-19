import { render, screen, act } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { Snackbar } from './Snackbar';

describe('Snackbar', () => {
  it('renders correctly', () => {
    render(<Snackbar message="Test message" isOpen={true} onClose={() => {}} />);
    expect(screen.getByText('Test message')).toBeInTheDocument();
  });

  it('calls onClose after 3 seconds', () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    render(<Snackbar message="Test message" isOpen={true} onClose={onClose} />);
    
    act(() => {
        vi.advanceTimersByTime(3000);
    });
    
    expect(onClose).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});
