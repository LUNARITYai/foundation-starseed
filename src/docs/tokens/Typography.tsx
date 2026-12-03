import type { ReactNode } from 'react'
import { Heading, Kbd, Text } from '@/components'
import {
  fontFamilies,
  fontSizes,
  fontWeights,
  letterSpacings,
  lineHeights,
  stepOf,
  toPx,
  type DesignToken,
} from './data'

const SAMPLE = 'Design is how it works'

function Subheading({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-4 text-base font-semibold tracking-tight">{children}</h3>
  )
}

/** Geist and Geist Mono: what each is for, with a glyph specimen. */
export function FontFamilies() {
  const roles: Record<string, { name: string; use: string; utility: string }> =
    {
      sans: {
        name: 'Geist',
        use: 'Interface and reading text. Headlines set it large and tight.',
        utility: 'font-sans',
      },
      mono: {
        name: 'Geist Mono',
        use: 'Labels, eyebrows, token names and numbers.',
        utility: 'font-mono',
      },
    }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {fontFamilies.map((token) => {
        const role = roles[stepOf(token)]
        return (
          <div
            key={token.name}
            className="grid gap-5 rounded-lg border border-border p-6"
          >
            <div
              className="text-7xl font-semibold leading-none tracking-tighter"
              style={{ fontFamily: `var(${token.cssVar})` }}
              aria-hidden
            >
              Aa
            </div>
            <div className="grid gap-1">
              <p className="text-lg font-semibold tracking-tight">
                {role.name}
              </p>
              <p className="text-sm text-muted-foreground">{role.use}</p>
            </div>
            <p
              className="break-words text-sm leading-relaxed text-muted-foreground"
              style={{ fontFamily: `var(${token.cssVar})` }}
            >
              ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
              &amp; @ # % ( ) [ ] {'{ }'} / ? !
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              {token.cssVar} · {role.utility}
            </p>
          </div>
        )
      })}
    </div>
  )
}

/** One row per size token, set in the actual size. */
export function TypeScale() {
  return (
    <div className="grid">
      {fontSizes.map((token) => {
        const step = stepOf(token)
        return (
          <div
            key={token.name}
            className="grid items-baseline gap-x-6 gap-y-1 border-t border-border py-4 md:grid-cols-[8rem_minmax(0,1fr)]"
          >
            <p className="font-mono text-xs text-muted-foreground">
              <span className="text-foreground">text-{step}</span>
              <span className="block">
                {toPx(token.value)}px · {token.value}
              </span>
            </p>
            <p
              className="font-semibold leading-tight tracking-tight text-balance"
              style={{ fontSize: `var(${token.cssVar})` }}
            >
              {SAMPLE}
            </p>
          </div>
        )
      })}
    </div>
  )
}

function Cell({
  token,
  utility,
  children,
}: {
  token: DesignToken
  utility: string
  children: ReactNode
}) {
  return (
    <div className="grid gap-3 rounded-lg border border-border p-4">
      <div className="min-h-16">{children}</div>
      <p className="font-mono text-xs text-muted-foreground">
        <span className="text-foreground">{utility}</span>
        <span className="block">{token.value}</span>
      </p>
    </div>
  )
}

/** Weight, line height and tracking: the three knobs besides size. */
export function TypeDetails() {
  return (
    <div className="grid gap-10">
      <div>
        <Subheading>Weight</Subheading>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {fontWeights.map((token) => (
            <Cell
              key={token.name}
              token={token}
              utility={`font-${stepOf(token)}`}
            >
              <p
                className="text-3xl tracking-tight"
                style={{ fontWeight: `var(${token.cssVar})` }}
              >
                Aa
              </p>
            </Cell>
          ))}
        </div>
      </div>
      <div>
        <Subheading>Line height</Subheading>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {lineHeights.map((token) => (
            <Cell
              key={token.name}
              token={token}
              utility={`leading-${stepOf(token)}`}
            >
              <p
                className="text-sm"
                style={{ lineHeight: `var(${token.cssVar})` }}
              >
                Tokens turn decisions into code that cannot drift.
              </p>
            </Cell>
          ))}
        </div>
      </div>
      <div>
        <Subheading>Letter spacing</Subheading>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {letterSpacings.map((token) => {
            const label = stepOf(token) === 'label'
            return (
              <Cell
                key={token.name}
                token={token}
                utility={`tracking-${stepOf(token)}`}
              >
                <p
                  className={
                    label
                      ? 'font-mono text-xs uppercase'
                      : 'text-2xl font-semibold'
                  }
                  style={{ letterSpacing: `var(${token.cssVar})` }}
                >
                  {label ? 'Eyebrow label' : 'Spacing'}
                </p>
              </Cell>
            )
          })}
        </div>
      </div>
    </div>
  )
}

const ROLES: { role: string; usage: string; sample: ReactNode }[] = [
  {
    role: 'Display',
    usage: '<Heading size="display">',
    sample: (
      <Heading as="h3" size="display">
        Display
      </Heading>
    ),
  },
  {
    role: 'Heading 1',
    usage: '<Heading size="h1">',
    sample: (
      <Heading as="h3" size="h1">
        Page title
      </Heading>
    ),
  },
  {
    role: 'Heading 2',
    usage: '<Heading size="h2">',
    sample: (
      <Heading as="h3" size="h2">
        Section title
      </Heading>
    ),
  },
  {
    role: 'Heading 3',
    usage: '<Heading size="h3">',
    sample: (
      <Heading as="h3" size="h3">
        Subsection
      </Heading>
    ),
  },
  {
    role: 'Heading 4',
    usage: '<Heading size="h4">',
    sample: (
      <Heading as="h3" size="h4">
        Group title
      </Heading>
    ),
  },
  {
    role: 'Heading 5',
    usage: '<Heading size="h5">',
    sample: (
      <Heading as="h3" size="h5">
        Card title
      </Heading>
    ),
  },
  {
    role: 'Lead',
    usage: '<Text variant="lead">',
    sample: (
      <Text variant="lead" tone="muted" className="max-w-[48ch]">
        One sentence that frames the page under a headline.
      </Text>
    ),
  },
  {
    role: 'Body',
    usage: '<Text>',
    sample: (
      <Text className="max-w-[60ch]">
        The default reading size for paragraphs, descriptions and form copy.
      </Text>
    ),
  },
  {
    role: 'Small',
    usage: '<Text variant="small">',
    sample: <Text variant="small">Dense UI: table cells, hints, menus.</Text>,
  },
  {
    role: 'Caption',
    usage: '<Text variant="caption">',
    sample: <Text variant="caption">Footnotes and secondary metadata.</Text>,
  },
  {
    role: 'Label',
    usage: '<Text variant="label">',
    sample: <Text variant="label">Eyebrow · metadata</Text>,
  },
  {
    role: 'Code',
    usage: '<code className="font-mono">',
    sample: (
      <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-sm">
        --ds-radius-base
      </code>
    ),
  },
  {
    role: 'Key',
    usage: '<Kbd>',
    sample: (
      <span className="flex gap-1">
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </span>
    ),
  },
]

/**
 * The semantic type roles, each rendered by the component that owns it. The
 * heading samples are h3 elements so this page keeps a single h1; the size
 * prop is what carries the role.
 */
export function TypeRoles() {
  return (
    <div className="grid">
      {ROLES.map(({ role, usage, sample }) => (
        <div
          key={role}
          className="grid items-center gap-x-6 gap-y-2 border-t border-border py-5 md:grid-cols-[12rem_minmax(0,1fr)]"
        >
          <p className="font-mono text-xs text-muted-foreground">
            <span className="text-foreground">{role}</span>
            <span className="block break-words">{usage}</span>
          </p>
          <div className="min-w-0">{sample}</div>
        </div>
      ))}
    </div>
  )
}
