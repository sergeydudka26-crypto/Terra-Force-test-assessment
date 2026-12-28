import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useTheme } from '@mui/material';
import { describe, expect, it } from 'vitest';
import ThemeSwitcher from './ThemeSwitcher';
import { renderWithProviders } from '@/src/test/renderWithProviders';

function ThemeModeProbe() {
  const theme = useTheme();
  return <span>{theme.palette.mode}</span>;
}

describe('ThemeSwitcher', () => {
  it('marks the selected theme and updates selection when clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <>
        <ThemeSwitcher />
        <ThemeModeProbe />
      </>,
    );

    const systemTheme = screen.getByRole('button', { name: 'System theme' });
    const darkTheme = screen.getByRole('button', { name: 'Dark theme' });

    expect(systemTheme).toHaveAttribute('aria-pressed', 'true');
    await user.click(darkTheme);

    expect(darkTheme).toHaveAttribute('aria-pressed', 'true');
    expect(systemTheme).toHaveAttribute('aria-pressed', 'false');
    expect(getComputedStyle(darkTheme).color).toBe('rgb(139, 148, 232)');
    expect(darkTheme.querySelector('svg')).toHaveClass('MuiSvgIcon-fontSizeMedium');
    expect(await screen.findByText('dark')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Light theme' }));
    const lightTheme = screen.getByRole('button', { name: 'Light theme' });
    expect(getComputedStyle(lightTheme).color).toBe('rgb(79, 91, 196)');
  });
});
