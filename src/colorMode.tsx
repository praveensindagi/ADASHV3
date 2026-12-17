import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { buildTheme, type ColorMode } from './theme'

const KEY = 'ae-color-mode'

interface ColorModeValue {
  mode: ColorMode
  toggle: () => void
}

const ColorModeContext = createContext<ColorModeValue>({ mode: 'dark', toggle: () => undefined })

/** The saved choice, else the device setting. Wrapped in try/catch because storage can be blocked. */
function initialMode(): ColorMode {
  try {
    const saved = window.localStorage.getItem(KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

/**
 * Light and dark mode. Follows the device until the person picks one with the sun/moon button, then remembers it.
 * Components read colours from `tokens` while rendering, so everything below re-renders when the mode changes
 * (anything that calls useColorMode() does, which App does at the top).
 */
export function ColorModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ColorMode>(initialMode)
  // buildTheme() also switches the live tokens, and it runs before the children render.
  const theme = useMemo(() => buildTheme(mode), [mode])

  useEffect(() => {
    document.documentElement.style.colorScheme = mode
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', mode === 'dark' ? '#000000' : '#F5F5F7')
  }, [mode])

  // Follow the device while nothing has been chosen
  useEffect(() => {
    const query = window.matchMedia?.('(prefers-color-scheme: light)')
    if (!query) return
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (window.localStorage.getItem(KEY)) return
      } catch {
        /* ignore */
      }
      setMode(e.matches ? 'light' : 'dark')
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const toggle = useCallback(() => {
    setMode((m) => {
      const next: ColorMode = m === 'dark' ? 'light' : 'dark'
      try {
        window.localStorage.setItem(KEY, next)
      } catch {
        /* the choice just will not be remembered */
      }
      return next
    })
  }, [])

  const value = useMemo(() => ({ mode, toggle }), [mode, toggle])
  return (
    <ColorModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  )
}

export const useColorMode = () => useContext(ColorModeContext)
