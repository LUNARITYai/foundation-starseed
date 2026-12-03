import { createContext, useContext } from 'react'
import type { Overrides } from './overrides'

export interface PlaygroundContextValue {
  overrides: Overrides
  /** Effective values, with token defaults filled in. */
  accent: string
  radius: number
  open: boolean
  setOpen: (open: boolean) => void
  /** Returns false (and changes nothing) when the color is not valid hex. */
  setAccent: (hex: string) => boolean
  setRadius: (px: number) => void
  reset: () => void
}

export const PlaygroundContext = createContext<PlaygroundContextValue | null>(
  null,
)

export function usePlayground(): PlaygroundContextValue {
  const context = useContext(PlaygroundContext)
  if (!context) throw new Error('usePlayground needs a PlaygroundProvider')
  return context
}
