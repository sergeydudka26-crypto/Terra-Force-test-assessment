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
      secondary: {
        main: mode === 'dark' ? '#8B94E8' : '#4F5BC4',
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
              backgroundColor: mode === 'light' ? '#FFFFFF' : '#121417',
              '& fieldset': {
                borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.12)',
              },
              '&:hover fieldset': {
                borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.16)' : 'rgba(0, 0, 0, 0.2)',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#5E6AD2',
                borderWidth: '2px',
              },
            },
            '& .MuiInputBase-input': {
              fontSize: '14px',
              color: mode === 'dark' ? '#F4F5F6' : '#171f26',
            },
            '& .MuiInputLabel-root': {
              color: mode === 'dark' ? '#8A8F98' : '#6B7280',
              fontSize: '14px',
            },
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          input: {
            '&:-webkit-autofill, &:-webkit-autofill:hover, &:-webkit-autofill:focus, &:-webkit-autofill:active':
              {
                WebkitBoxShadow: `0 0 0 100px ${mode === 'dark' ? '#121417' : '#FFFFFF'} inset`,
                WebkitTextFillColor: mode === 'dark' ? '#F4F5F6' : '#171f26',
                caretColor: mode === 'dark' ? '#F4F5F6' : '#171f26',
              },
            '&::-webkit-calendar-picker-indicator': {
              filter: mode === 'dark' ? 'invert(1)' : 'none',
              cursor: 'pointer',
            },
          },
        },
      },
      MuiSelect: {
        styleOverrides: {
          select: {
            '&.language-switcher-display': {
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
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
