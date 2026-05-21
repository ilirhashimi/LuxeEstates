import {
  type PropsWithChildren,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { CssBaseline, ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material'

import { ThemeModeContext, type ThemeMode, type ThemeModeContextValue } from '@/providers/theme-context'

const STORAGE_KEY = 're-theme-mode'

function resolveInitialMode(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'dark'
  }

  const storedMode = window.localStorage.getItem(STORAGE_KEY)

  if (storedMode === 'light' || storedMode === 'dark') {
    return storedMode
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeModeProvider({ children }: PropsWithChildren) {
  const [mode, setMode] = useState<ThemeMode>(resolveInitialMode)

  useEffect(() => {
    document.documentElement.dataset.theme = mode
    window.localStorage.setItem(STORAGE_KEY, mode)
  }, [mode])

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: mode === 'dark' ? '#d3b578' : '#8f6a2a',
          },
          secondary: {
            main: mode === 'dark' ? '#6f8f9a' : '#31515c',
          },
          background: {
            default: mode === 'dark' ? '#111111' : '#f7f4ef',
            paper: mode === 'dark' ? '#181818' : '#ffffff',
          },
        },
        shape: {
          borderRadius: 18,
        },
        typography: {
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          button: {
            textTransform: 'none',
            fontWeight: 600,
          },
        },
        components: {
          MuiTextField: {
            defaultProps: {
              variant: 'outlined',
              size: 'small',
            },
          },
          MuiSelect: {
            defaultProps: {
              size: 'small',
            },
          },
          MuiCard: {
            styleOverrides: {
              root: {
                boxShadow: mode === 'dark' ? '0 20px 45px rgba(0, 0, 0, 0.32)' : '0 18px 36px rgba(15, 23, 42, 0.08)',
              },
            },
          },
        },
      }),
    [mode],
  )

  const value = useMemo<ThemeModeContextValue>(
    () => ({
      mode,
      setMode,
      toggleMode: () => setMode((currentMode) => (currentMode === 'dark' ? 'light' : 'dark')),
    }),
    [mode],
  )

  return (
    <ThemeModeContext.Provider value={value}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeModeContext.Provider>
  )
}
