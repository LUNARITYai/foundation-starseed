import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { normalizeHex } from '@/lib/color'
import { PlaygroundContext, type PlaygroundContextValue } from './context'
import {
  DEFAULT_ACCENT,
  DEFAULT_RADIUS,
  NO_OVERRIDES,
  applyOverrides,
  clampRadius,
  loadOverrides,
  saveOverrides,
  type Overrides,
} from './overrides'

/**
 * Owns the playground overrides. State changes write straight to <html> and to
 * localStorage in the same handler, so there is no render in between.
 */
export function PlaygroundProvider({ children }: { children: ReactNode }) {
  const [overrides, setOverrides] = useState<Overrides>(loadOverrides)
  const [open, setOpen] = useState(false)

  const commit = useCallback((next: Overrides) => {
    applyOverrides(next)
    saveOverrides(next)
    setOverrides(next)
  }, [])

  const setAccent = useCallback(
    (input: string) => {
      const hex = normalizeHex(input)
      if (!hex) return false
      commit({ ...overrides, accent: hex })
      return true
    },
    [commit, overrides],
  )

  const setRadius = useCallback(
    (px: number) => commit({ ...overrides, radius: clampRadius(px) }),
    [commit, overrides],
  )

  const reset = useCallback(() => commit(NO_OVERRIDES), [commit])

  const value = useMemo<PlaygroundContextValue>(
    () => ({
      overrides,
      accent: overrides.accent ?? DEFAULT_ACCENT,
      radius: overrides.radius ?? DEFAULT_RADIUS,
      open,
      setOpen,
      setAccent,
      setRadius,
      reset,
    }),
    [overrides, open, setAccent, setRadius, reset],
  )

  return (
    <PlaygroundContext.Provider value={value}>
      {children}
    </PlaygroundContext.Provider>
  )
}
