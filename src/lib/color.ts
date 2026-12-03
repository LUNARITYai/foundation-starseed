/**
 * Color helpers for docs and the playground: WCAG contrast math and a way to
 * read back the color the browser actually painted (after `var()`, `color-mix()`
 * and theme resolution), so documentation never goes stale.
 */

/** Accepts `#abc` and `#aabbcc` (with or without `#`); returns `#aabbcc` or null. */
export function normalizeHex(input: string): string | null {
  const raw = input.trim().replace(/^#/, '')
  if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(raw)) return null
  const full =
    raw.length === 3
      ? raw
          .split('')
          .map((c) => c + c)
          .join('')
      : raw
  return `#${full.toLowerCase()}`
}

function channelToLinear(channel: number): number {
  const c = channel / 255
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

/** WCAG relative luminance of a `#rrggbb` color (any alpha suffix is ignored). */
export function luminance(hex: string): number {
  const n = parseInt(hex.slice(1, 7), 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(
    channelToLinear,
  )
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** WCAG contrast ratio between two `#rrggbb` colors (1 to 21). */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** Black or white, whichever reads better on `background`. */
export function readableForeground(background: string): '#000000' | '#ffffff' {
  return contrastRatio(background, '#000000') >=
    contrastRatio(background, '#ffffff')
    ? '#000000'
    : '#ffffff'
}

export type ContrastLevel = 'AAA' | 'AA' | 'AA large' | 'Fail'

/** WCAG 2.x conformance level for normal-size text at this ratio. */
export function contrastLevel(ratio: number): ContrastLevel {
  if (ratio >= 7) return 'AAA'
  if (ratio >= 4.5) return 'AA'
  if (ratio >= 3) return 'AA large'
  return 'Fail'
}

let scratch: CanvasRenderingContext2D | null | undefined

function context(): CanvasRenderingContext2D | null {
  if (scratch === undefined) {
    try {
      scratch =
        document
          .createElement('canvas')
          .getContext('2d', { willReadFrequently: true }) ?? null
    } catch {
      scratch = null
    }
  }
  return scratch
}

const hexCache = new Map<string, string | null>()

/**
 * Any CSS color the browser understands (`rgb()`, `oklch()`, `color(srgb ...)`,
 * `color-mix()` results) to `#rrggbb`, or `#rrggbbaa` when translucent.
 * Returns null where canvas is unavailable (jsdom) or the color is invalid.
 */
export function cssColorToHex(css: string): string | null {
  const key = css.trim()
  if (!key) return null
  if (hexCache.has(key)) return hexCache.get(key)!

  let result: string | null = null
  const ctx = context()
  if (ctx) {
    // An invalid color leaves fillStyle unchanged, so probe with two sentinels.
    ctx.fillStyle = '#000000'
    ctx.fillStyle = key
    const first = ctx.fillStyle
    ctx.fillStyle = '#ffffff'
    ctx.fillStyle = key
    if (first === ctx.fillStyle) {
      ctx.clearRect(0, 0, 1, 1)
      ctx.fillRect(0, 0, 1, 1)
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data
      const hex = [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')
      result = `#${hex}${a < 255 ? a.toString(16).padStart(2, '0') : ''}`
    }
  }
  hexCache.set(key, result)
  return result
}
