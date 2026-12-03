import { useCallback, useEffect, useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

/** localStorage key. The inline script in index.html reads the same key. */
export const THEME_STORAGE_KEY = 'theme'

const isTheme = (value: unknown): value is Theme =>
  value === 'light' || value === 'dark'

function readStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY)
    return isTheme(value) ? value : null
  } catch {
    return null
  }
}

function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
}

// The DOM attribute is the source of truth (the inline script sets it before
// first paint); React subscribes to it instead of keeping a second copy.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })
  return () => observer.disconnect()
}

const getSnapshot = (): Theme => {
  const value = document.documentElement.dataset.theme
  return isTheme(value) ? value : 'light'
}

const getServerSnapshot = (): Theme => 'light'

/**
 * Current theme plus setters. `data-theme` on <html> drives the CSS tokens.
 * An explicit choice is persisted; until one is made the theme follows the
 * operating system preference.
 */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  useEffect(() => {
    // Make sure the attribute exists even when the inline script did not run
    // (tests, Storybook).
    if (!isTheme(document.documentElement.dataset.theme)) {
      applyTheme(readStoredTheme() ?? systemTheme())
    }

    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const onSystemChange = () => {
      if (readStoredTheme() === null) applyTheme(systemTheme())
    }
    query.addEventListener('change', onSystemChange)
    return () => query.removeEventListener('change', onSystemChange)
  }, [])

  const setTheme = useCallback((next: Theme) => {
    applyTheme(next)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Storage can be blocked; the theme still applies for this session.
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(getSnapshot() === 'dark' ? 'light' : 'dark')
  }, [setTheme])

  return { theme, setTheme, toggleTheme }
}
