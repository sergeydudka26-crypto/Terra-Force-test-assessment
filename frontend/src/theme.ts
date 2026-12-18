import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface TypeBackground {
    grey: string;
  }
}

export const getTheme = (mode: 'light' | 'dark') =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: '#5E6AD2',
      },
      background: {
        default: mode === 'dark' ? '#12151c' : '#f0f0f0',
        paper: mode === 'dark' ? '#121417' : '#FFFFFF',
        grey: mode === 'dark' ? '#1a1f26' : '#e0e0e0',
      },
      text: {
        primary: mode === 'dark' ? '#fff' : '#171f26',
        secondary: mode === 'dark' ? '#8A8F98' : '#6B7280',
      },
      action: {
        hover: mode === 'dark' ? '#252c38' : '#dcdcdc',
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
              backgroundColor: mode === 'light' ? '#ffffff' : '#000000',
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
