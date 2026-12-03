import { Badge } from '@/components'
import { cn } from '@/lib/utils'
import { contrastLevel, contrastRatio } from '@/lib/color'
import { eyebrow } from '../styles'
import {
  accentScale,
  colorGroups,
  neutralScale,
  referenceLabel,
  semanticColor,
  statusScales,
  stepOf,
  type DesignToken,
} from './data'
import { ThemeScope } from './ThemeScope'
import { useCopy } from './useCopy'
import { usePaintedColors } from './usePaintedColors'

/** The painted color as hex, falling back to the declared value if unreadable. */
const shown = (hex: string | null, token: DesignToken) =>
  hex ?? (token.value.startsWith('#') ? token.value.toLowerCase() : '…')

function Tile({ token, label }: { token: DesignToken; label?: string }) {
  const { ref, background } = usePaintedColors<HTMLSpanElement>()
  const { copied, copy } = useCopy()

  return (
    <button
      type="button"
      onClick={() => copy(`var(${token.cssVar})`)}
      aria-label={`Copy var(${token.cssVar})`}
      className="group grid cursor-pointer gap-2 rounded-sm text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span
        ref={ref}
        aria-hidden
        className="block h-16 rounded-sm ring-1 ring-inset ring-foreground/15 transition-transform duration-fast group-hover:-translate-y-0.5"
        style={{ backgroundColor: `var(${token.cssVar})` }}
      />
      <span className="grid gap-0.5 font-mono text-xs">
        <span>{copied ? 'Copied' : (label ?? stepOf(token))}</span>
        <span className="uppercase text-muted-foreground">
          {shown(background, token)}
        </span>
      </span>
    </button>
  )
}

function Scale({
  title,
  note,
  tokens,
}: {
  title: string
  note?: string
  tokens: DesignToken[]
}) {
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-base font-semibold tracking-tight">{title}</h3>
        {note && (
          <p className="max-w-[60ch] text-sm text-muted-foreground">{note}</p>
        )}
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(3.75rem,1fr))] gap-x-3 gap-y-5">
        {tokens.map((token) => (
          <Tile key={token.name} token={token} />
        ))}
      </div>
    </div>
  )
}

/** The 13-step true-gray scale. Components never use these directly. */
export function NeutralScale() {
  return (
    <Scale
      title="Neutral"
      note="True gray, no tint. The whole interface is drawn with these."
      tokens={neutralScale}
    />
  )
}

/** The accent scale: one base color, nine derived steps. */
export function AccentScale() {
  return (
    <Scale
      title="Accent"
      note="Every step is color-mix() of one base variable. Change --ds-palette-accent-base and the scale follows."
      tokens={accentScale}
    />
  )
}

export function StatusScales() {
  return (
    <div className="grid gap-8">
      {statusScales.map(({ name, steps }) => (
        <Scale
          key={name}
          title={name[0].toUpperCase() + name.slice(1)}
          tokens={steps}
        />
      ))}
    </div>
  )
}

function SemanticSwatch({
  token,
  theme,
}: {
  token: DesignToken
  theme: 'light' | 'dark'
}) {
  const { ref, background } = usePaintedColors<HTMLSpanElement>()
  const reference = referenceLabel(token)

  return (
    <ThemeScope
      theme={theme}
      className="flex min-w-0 items-center gap-3 rounded-md border border-border p-2"
    >
      <span
        ref={ref}
        aria-hidden
        className="size-8 shrink-0 rounded-sm ring-1 ring-inset ring-foreground/15"
        style={{ backgroundColor: `var(${token.cssVar})` }}
      />
      <span className="grid min-w-0 font-mono text-xs">
        <span className="uppercase">{shown(background, token)}</span>
        <span className="truncate text-muted-foreground">
          {reference ?? 'derived'}
        </span>
      </span>
      <span className="sr-only">{theme} theme</span>
    </ThemeScope>
  )
}

function SemanticRow({ short }: { short: string }) {
  const color = semanticColor(short)
  const { copied, copy } = useCopy()
  if (!color) return null

  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-3 border-t border-border py-4 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)] md:items-center">
      <div className="col-span-2 grid gap-1 md:col-span-1">
        <button
          type="button"
          onClick={() => copy(`var(${color.cssVar})`)}
          aria-label={`Copy var(${color.cssVar})`}
          className="w-fit cursor-pointer rounded-sm text-left font-mono text-sm outline-none transition-colors duration-fast hover:text-accent-strong focus-visible:ring-2 focus-visible:ring-ring"
        >
          {copied ? 'Copied' : short}
        </button>
        {color.description && (
          <p className="max-w-[44ch] text-sm text-muted-foreground">
            {color.description}
          </p>
        )}
      </div>
      <SemanticSwatch token={color.light} theme="light" />
      <SemanticSwatch token={color.dark} theme="dark" />
    </div>
  )
}

/** Every semantic token, grouped by role, in both themes side by side. */
export function SemanticColors() {
  return (
    <div className="grid gap-10">
      {colorGroups.map((group) => (
        <div key={group.name}>
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-base font-semibold tracking-tight">
              {group.name}
            </h3>
            <p className="text-sm text-muted-foreground">{group.note}</p>
          </div>
          <div
            className={cn(
              'hidden gap-3 pb-2 md:grid md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)]',
              eyebrow,
            )}
          >
            <span>Token</span>
            <span>Light</span>
            <span>Dark</span>
          </div>
          {group.tokens.map((short) => (
            <SemanticRow key={short} short={short} />
          ))}
        </div>
      ))}
    </div>
  )
}

const PAIRS = [
  { label: 'Text', fg: 'foreground', bg: 'background', min: 4.5 },
  {
    label: 'Secondary text',
    fg: 'muted-foreground',
    bg: 'background',
    min: 4.5,
  },
  {
    label: 'Secondary text on muted',
    fg: 'muted-foreground',
    bg: 'muted',
    min: 4.5,
  },
  {
    label: 'Primary action',
    fg: 'primary-foreground',
    bg: 'primary',
    min: 4.5,
  },
  { label: 'Accent action', fg: 'accent-foreground', bg: 'accent', min: 4.5 },
  {
    label: 'Accent text and links',
    fg: 'accent-strong',
    bg: 'background',
    min: 4.5,
  },
  { label: 'Destructive text', fg: 'destructive', bg: 'background', min: 4.5 },
  { label: 'Success text', fg: 'success', bg: 'background', min: 4.5 },
  { label: 'Warning text', fg: 'warning', bg: 'background', min: 4.5 },
  { label: 'Info text', fg: 'info', bg: 'background', min: 4.5 },
  { label: 'Focus ring', fg: 'ring', bg: 'background', min: 3 },
  { label: 'Control border', fg: 'input', bg: 'background', min: 3 },
] as const

function ContrastCell({
  pair,
  theme,
}: {
  pair: (typeof PAIRS)[number]
  theme: 'light' | 'dark'
}) {
  const { ref, background, foreground } = usePaintedColors<HTMLSpanElement>()
  const ratio =
    background && foreground ? contrastRatio(background, foreground) : null
  const pass = ratio !== null && ratio >= pair.min
  const level =
    ratio === null
      ? '…'
      : !pass
        ? 'Fail'
        : pair.min === 3
          ? 'Pass'
          : contrastLevel(ratio)

  return (
    <div className="flex items-center gap-3">
      <span
        ref={ref}
        aria-hidden
        data-theme={theme}
        className="grid size-10 shrink-0 place-content-center rounded-sm font-mono text-sm font-semibold ring-1 ring-inset ring-foreground/15"
        style={{
          backgroundColor: `var(--ds-color-${pair.bg})`,
          color: `var(--ds-color-${pair.fg})`,
        }}
      >
        Aa
      </span>
      <span className="grid gap-1 font-mono text-xs">
        <span className="tabular-nums">
          {ratio === null ? '…' : `${ratio.toFixed(1)}:1`}
        </span>
        <Badge variant={pass ? 'outline' : 'destructive'} className="w-fit">
          {level}
        </Badge>
      </span>
    </div>
  )
}

/** Measured contrast of the pairs the system relies on, in both themes. */
export function ContrastTable() {
  return (
    <div role="table" aria-label="Contrast of token pairs" className="grid">
      <div
        role="row"
        className={cn(
          'hidden gap-3 pb-2 md:grid md:grid-cols-[minmax(0,1.4fr)_5rem_minmax(0,1fr)_minmax(0,1fr)]',
          eyebrow,
        )}
      >
        <span role="columnheader">Pair</span>
        <span role="columnheader">Needs</span>
        <span role="columnheader">Light</span>
        <span role="columnheader">Dark</span>
      </div>
      {PAIRS.map((pair) => (
        <div
          key={pair.label}
          role="row"
          className="grid grid-cols-2 gap-x-3 gap-y-3 border-t border-border py-3 md:grid-cols-[minmax(0,1.4fr)_5rem_minmax(0,1fr)_minmax(0,1fr)] md:items-center"
        >
          <div role="cell" className="col-span-2 md:col-span-1">
            <p className="text-sm font-medium">{pair.label}</p>
            <p className="font-mono text-xs text-muted-foreground">
              {pair.fg} on {pair.bg}
            </p>
          </div>
          <span
            role="cell"
            className="hidden font-mono text-xs text-muted-foreground md:block"
          >
            {pair.min}:1
          </span>
          <div role="cell">
            <ContrastCell pair={pair} theme="light" />
          </div>
          <div role="cell">
            <ContrastCell pair={pair} theme="dark" />
          </div>
        </div>
      ))}
    </div>
  )
}
