/**
 * Playground logic, kept free of React so it is easy to test.
 *
 * The whole re-theming mechanism is two CSS variables on <html>:
 *   --ds-palette-accent-base  every accent step derives from it (color-mix)
 *   --ds-radius-base          every radius step except none/full scales from it
 * Because `accent-foreground` is a fixed token, a custom accent also sets a
 * readable foreground (black or white, whichever contrasts more).
 */

import { normalizeHex, readableForeground } from '@/lib/color'
import { site } from '@/site'

// Namespaced: sites published under one origin share localStorage.
export const STORAGE_KEY = `${site.shortName.toLowerCase()}.playground`

export const VAR_ACCENT = '--ds-palette-accent-base'
export const VAR_ACCENT_FOREGROUND = '--ds-color-accent-foreground'
export const VAR_RADIUS = '--ds-radius-base'

export const DEFAULT_ACCENT = '#19c3d6'
export const DEFAULT_RADIUS = 4
export const RADIUS_RANGE = { min: 0, max: 16 } as const

export interface Overrides {
  /** `#rrggbb`, or null for the token default. */
  accent: string | null
  /** Pixels for `--ds-radius-base`, or null for the token default. */
  radius: number | null
}

export const NO_OVERRIDES: Overrides = { accent: null, radius: null }

export const ACCENT_PRESETS = [
  { name: 'Nebula', value: '#19c3d6' },
  { name: 'Lime', value: '#a3e635' },
  { name: 'Amber', value: '#f59e0b' },
  { name: 'Coral', value: '#fb7185' },
  { name: 'Violet', value: '#a78bfa' },
  { name: 'Azure', value: '#2563eb' },
] as const

export function clampRadius(value: number): number {
  return Math.min(
    RADIUS_RANGE.max,
    Math.max(RADIUS_RANGE.min, Math.round(value)),
  )
}

/** The CSS variables an override set writes to <html>. Empty when untouched. */
export function toCssVars(overrides: Overrides): Record<string, string> {
  const vars: Record<string, string> = {}
  if (overrides.accent) {
    vars[VAR_ACCENT] = overrides.accent
    vars[VAR_ACCENT_FOREGROUND] = readableForeground(overrides.accent)
  }
  if (overrides.radius !== null) vars[VAR_RADIUS] = `${overrides.radius}px`
  return vars
}

const MANAGED_VARS = [VAR_ACCENT, VAR_ACCENT_FOREGROUND, VAR_RADIUS]

/** Write the overrides to `root`, clearing any managed variable no longer set. */
export function applyOverrides(
  overrides: Overrides,
  root: HTMLElement = document.documentElement,
) {
  const vars = toCssVars(overrides)
  for (const name of MANAGED_VARS) {
    if (name in vars) root.style.setProperty(name, vars[name])
    else root.style.removeProperty(name)
  }
}

/** Shape copied to the clipboard: the active theme and the variables set. */
export function overridesToJson(
  overrides: Overrides,
  theme: 'light' | 'dark',
): string {
  return JSON.stringify({ theme, overrides: toCssVars(overrides) }, null, 2)
}

export function parseStored(raw: string | null): Overrides {
  if (!raw) return NO_OVERRIDES
  try {
    const data: unknown = JSON.parse(raw)
    if (typeof data !== 'object' || data === null) return NO_OVERRIDES
    const { accent, radius } = data as Record<string, unknown>
    return {
      accent: typeof accent === 'string' ? normalizeHex(accent) : null,
      radius:
        typeof radius === 'number' && Number.isFinite(radius)
          ? clampRadius(radius)
          : null,
    }
  } catch {
    return NO_OVERRIDES
  }
}

export function loadOverrides(): Overrides {
  try {
    return parseStored(localStorage.getItem(STORAGE_KEY))
  } catch {
    return NO_OVERRIDES
  }
}

export function saveOverrides(overrides: Overrides) {
  try {
    if (overrides.accent === null && overrides.radius === null) {
      localStorage.removeItem(STORAGE_KEY)
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides))
    }
  } catch {
    // Storage can be blocked; the overrides still apply for this session.
  }
}

/** Call before first render so a returning visitor never sees the defaults. */
export function applyStoredOverrides() {
  applyOverrides(loadOverrides())
}
