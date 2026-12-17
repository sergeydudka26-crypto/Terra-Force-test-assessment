import { createTheme } from '@mui/material/styles';

export const getTheme = (mode: 'light' | 'dark') =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: '#5E6AD2',
      },
      background: {
        default: mode === 'dark' ? '#0B0C0E' : '#FAFAFA',
        paper: mode === 'dark' ? '#121417' : '#FFFFFF',
      },
      text: {
        primary: mode === 'dark' ? '#F4F5F6' : '#111827',
        secondary: mode === 'dark' ? '#8A8F98' : '#6B7280',
      },
      action: {
        hover: mode === 'dark' ? '#1A1D23' : '#F3F4F6',
      },
      divider: mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.12)',
    },
    typography: {
      fontFamily: 'Inter, sans-serif',
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '6px',
            textTransform: 'none',
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: '6px',
            },
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            padding: '8px',
          },
        },
      },
    },
  });
