// Selectors over the generated token data. The docs read everything from here
// so a token added to tokens/src shows up in the documentation without edits.
import {
  primitives,
  themes,
  type DesignToken,
} from '../../../tokens/build/js/tokens.js'

export type { DesignToken }

/** The last path segment: `palette.neutral.500` -> `500`. */
export const stepOf = (token: DesignToken) => token.path[token.path.length - 1]

const under = (prefix: string) =>
  primitives.filter((token) => token.name.startsWith(`${prefix}.`))

/** Numeric steps ascending, with named steps (`base`) first. */
const bySteps = (tokens: DesignToken[]) =>
  [...tokens].sort((a, b) => {
    const [x, y] = [Number(stepOf(a)), Number(stepOf(b))]
    if (Number.isNaN(x) && Number.isNaN(y)) return 0
    if (Number.isNaN(x)) return -1
    if (Number.isNaN(y)) return 1
    return x - y
  })

export const neutralScale = bySteps(under('palette.neutral'))
export const accentScale = bySteps(under('palette.accent'))

export const statusScales = ['success', 'warning', 'info', 'destructive'].map(
  (name) => ({ name, steps: bySteps(under(`palette.status.${name}`)) }),
)

export const fontFamilies = under('typography.fontFamily')
export const fontSizes = under('typography.fontSize')
export const fontWeights = under('typography.fontWeight')
export const lineHeights = under('typography.lineHeight')
export const letterSpacings = under('typography.letterSpacing')

export const spacingScale = bySteps(under('spacing'))
export const radiusSteps = under('radius').filter(
  (token) => stepOf(token) !== 'base',
)
export const radiusBase = primitives.find(
  (token) => token.name === 'radius.base',
)
export const shadowScale = under('shadow')
export const durations = under('motion.duration')
export const easings = under('motion.easing')

export const rootPx = 16

/** `0.25rem` / `16px` / `0` to pixels. */
export function toPx(value: string): number {
  const n = parseFloat(value)
  return value.trim().endsWith('rem') ? n * rootPx : n
}

/** `{palette.neutral.950}` -> `neutral.950`; literals and expressions are null. */
export function referenceLabel(token: DesignToken): string | null {
  const match = token.reference?.match(/^\{([^}]+)\}$/)
  return match ? match[1].replace(/^palette\./, '') : null
}

/** Semantic color tokens grouped by role. Every token must appear once. */
export const colorGroups = [
  {
    name: 'Surfaces',
    note: 'What things sit on.',
    tokens: ['background', 'surface', 'muted', 'overlay'],
  },
  {
    name: 'Text',
    note: 'Foreground at two levels of emphasis.',
    tokens: ['foreground', 'muted-foreground'],
  },
  {
    name: 'Borders',
    note: 'Depth comes from lines, not shadows.',
    tokens: ['border', 'border-strong', 'input'],
  },
  {
    name: 'Actions',
    note: 'Primary is ink, not a hue.',
    tokens: [
      'primary',
      'primary-foreground',
      'secondary',
      'secondary-foreground',
    ],
  },
  {
    name: 'Accent',
    note: 'The one signal color. Used rarely so it means something.',
    tokens: ['accent', 'accent-foreground', 'accent-strong', 'ring'],
  },
  {
    name: 'Status',
    note: 'Muted: mostly an icon and a border on a neutral surface.',
    tokens: [
      'success',
      'success-foreground',
      'warning',
      'warning-foreground',
      'info',
      'info-foreground',
      'destructive',
      'destructive-foreground',
    ],
  },
] as const

export interface SemanticColor {
  /** `color.primary` */
  name: string
  /** `primary` */
  short: string
  cssVar: string
  description: string | null
  light: DesignToken
  dark: DesignToken
}

export function semanticColor(short: string): SemanticColor | null {
  const light = themes.light.find((token) => token.name === `color.${short}`)
  const dark = themes.dark.find((token) => token.name === `color.${short}`)
  if (!light || !dark) return null
  return {
    name: light.name,
    short,
    cssVar: light.cssVar,
    description: light.description,
    light,
    dark,
  }
}

/** Semantic tokens that exist in the build but belong to no group. */
export const ungroupedColors = themes.light
  .map((token) => stepOf(token))
  .filter(
    (short) =>
      !colorGroups.some((group) =>
        (group.tokens as readonly string[]).includes(short),
      ),
  )

export const tokenCounts = {
  primitives: primitives.length,
  semantic: themes.light.length,
  themes: Object.keys(themes).length,
}
