import { createTheme } from '@mui/material/styles';

const ERP_FONT_FAMILY = '"Manrope", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1565C0',
    },
    secondary: {
      main: '#42A5F5',
    },
    background: {
      default: '#F5F7FA',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1F2937',
    },
    success: {
      main: '#2E7D32',
    },
    warning: {
      main: '#ED6C02',
    },
    error: {
      main: '#D32F2F',
    },
  },
  typography: {
    fontFamily: ERP_FONT_FAMILY,
    h1: {
      fontFamily: ERP_FONT_FAMILY,
      fontWeight: 600,
      fontSize: '1.75rem', // 28px
      lineHeight: 1.25,
    },
    h2: {
      fontFamily: ERP_FONT_FAMILY,
      fontWeight: 600,
      fontSize: '1.625rem', // 26px
      lineHeight: 1.25,
    },
    h3: {
      fontFamily: ERP_FONT_FAMILY,
      fontWeight: 600,
      fontSize: '1.5rem', // 24px
      lineHeight: 1.3,
    },
    h4: {
      fontFamily: ERP_FONT_FAMILY,
      fontWeight: 600,
      fontSize: '1.5rem', // 24px (Page heading)
      lineHeight: 1.3,
    },
    h5: {
      fontFamily: ERP_FONT_FAMILY,
      fontWeight: 600,
      fontSize: '1.125rem', // 18px (Section heading)
      lineHeight: 1.35,
    },
    h6: {
      fontFamily: ERP_FONT_FAMILY,
      fontWeight: 600,
      fontSize: '1rem', // 16px (Section heading)
      lineHeight: 1.4,
    },
    subtitle1: {
      fontFamily: ERP_FONT_FAMILY,
      fontWeight: 500,
      fontSize: '0.875rem', // 14px
    },
    subtitle2: {
      fontFamily: ERP_FONT_FAMILY,
      fontWeight: 600,
      fontSize: '0.8125rem', // 13px
    },
    body1: {
      fontFamily: ERP_FONT_FAMILY,
      fontWeight: 400,
      fontSize: '0.875rem', // 14px
    },
    body2: {
      fontFamily: ERP_FONT_FAMILY,
      fontWeight: 400,
      fontSize: '0.8125rem', // 13px
    },
    button: {
      fontFamily: ERP_FONT_FAMILY,
      fontWeight: 600,
      fontSize: '0.875rem', // 14px
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          scrollbarColor: '#ffffff #f8fafc',
          '&::-webkit-scrollbar, & *::-webkit-scrollbar': {
            width: 8,
            height: 8,
          },
          '&::-webkit-scrollbar-track, & *::-webkit-scrollbar-track': {
            background: '#f8fafc',
            borderRadius: 4,
          },
          '&::-webkit-scrollbar-thumb, & *::-webkit-scrollbar-thumb': {
            background: '#ffffff',
            borderRadius: 4,
            border: '1.5px solid #cbd5e1',
            boxShadow: '0 1px 2px rgba(0, 0, 0, 0.08)',
            '&:hover': {
              background: '#f1f5f9',
              borderColor: '#94a3b8',
            },
          },
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          fontFamily: ERP_FONT_FAMILY,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: ERP_FONT_FAMILY,
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '0.875rem', // 14px
          borderRadius: 8,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontFamily: ERP_FONT_FAMILY,
          fontWeight: 600,
          fontSize: '0.8125rem', // 13px
        },
        body: {
          fontFamily: ERP_FONT_FAMILY,
          fontWeight: 400,
          fontSize: '0.8125rem', // 13px
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontFamily: ERP_FONT_FAMILY,
          fontWeight: 500,
          fontSize: '0.8125rem', // 13px
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          fontFamily: ERP_FONT_FAMILY,
          fontWeight: 500,
          fontSize: '0.8125rem', // 13px
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          fontFamily: ERP_FONT_FAMILY,
          fontWeight: 400,
          fontSize: '0.875rem', // 14px
        },
        input: {
          fontFamily: ERP_FONT_FAMILY,
          fontWeight: 400,
          fontSize: '0.875rem', // 14px
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        select: {
          fontFamily: ERP_FONT_FAMILY,
          fontWeight: 400,
          fontSize: '0.875rem', // 14px
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontFamily: ERP_FONT_FAMILY,
          fontSize: '0.875rem', // 14px
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        label: {
          fontFamily: ERP_FONT_FAMILY,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.05)',
          borderRadius: 12,
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontFamily: ERP_FONT_FAMILY,
          color: '#1F2937 !important',
          fontWeight: 600,
          fontSize: '1.125rem', // 18px
        },
      },
    },
  },
});

export default theme;
