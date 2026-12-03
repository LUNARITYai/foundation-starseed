import type { ReactNode } from 'react'

import {
  AccentScale,
  ContrastTable,
  FontFamilies,
  MotionScale,
  NeutralScale,
  RadiusScale,
  SemanticColors,
  ShadowScale,
  SpacingScale,
  StatusScales,
  TypeDetails,
  TypeRoles,
  TypeScale,
  tokenCounts,
} from '@/docs/tokens'
import { cn } from '@/lib/utils'
import { hrefFor } from '../route'
import { CodeBlock } from '../ui/CodeBlock'
import { PageHeader, Section } from '../ui/Page'
import { eyebrow } from '../ui/styles'

const SECTIONS = [
  { id: 'color', title: 'Color' },
  { id: 'typography', title: 'Typography' },
  { id: 'spacing', title: 'Spacing' },
  { id: 'radius', title: 'Radius' },
  { id: 'shadow', title: 'Shadow' },
  { id: 'motion', title: 'Motion' },
  { id: 'extend', title: 'Extend' },
] as const

const index = (id: (typeof SECTIONS)[number]['id']) =>
  String(SECTIONS.findIndex((s) => s.id === id) + 1).padStart(2, '0')

/** A labelled block inside a section. Not a heading: the section owns that. */
function Part({
  label,
  note,
  children,
}: {
  label: string
  note?: ReactNode
  children: ReactNode
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <div className="grid gap-1 border-b border-border pb-3">
        <p className={cn(eyebrow, 'text-foreground')}>{label}</p>
        {note && (
          <p className="max-w-[64ch] text-sm text-muted-foreground">{note}</p>
        )}
      </div>
      {children}
    </div>
  )
}

const EXTEND = `// 1. tokens/src/semantic/light.json  (and dark.json: same names, both themes)
"warning-subtle": {
  "$value": "{palette.status.warning.400}",
  "$description": "Quiet background behind a warning."
}

// 2. Rebuild. This runs automatically before dev, build, test and storybook.
pnpm tokens:build

// 3. globals.css: expose it to Tailwind (one line, no values)
--color-warning-subtle: var(--ds-color-warning-subtle);

// 4. Use it
<div className="bg-warning-subtle" />`

export function TokensView() {
  return (
    <>
      <PageHeader
        index="04"
        label="Tokens"
        title="The decisions behind everything"
      >
        {tokenCounts.primitives} primitive and {tokenCounts.semantic} semantic
        tokens, in {tokenCounts.themes} themes. Everything on this page is read
        from the generated token data, so it is documentation that cannot go
        stale.
      </PageHeader>

      <nav
        aria-label="Token groups"
        className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border-strong py-5"
      >
        {SECTIONS.map(({ id, title }) => (
          <a
            key={id}
            href={hrefFor('tokens', id)}
            className={cn(
              eyebrow,
              'rounded-sm outline-none transition-colors duration-fast hover:text-accent-strong focus-visible:ring-2 focus-visible:ring-ring',
            )}
          >
            {title}
          </a>
        ))}
      </nav>

      <Section
        id="color"
        index={index('color')}
        title="Color"
        note="Two layers. Primitives hold raw values; semantic tokens give them roles. Components only know the semantic layer, so a theme is a second set of values for the same names."
      >
        <div className="grid grid-cols-[minmax(0,1fr)] gap-16">
          <Part
            label="Primitive palettes"
            note="Emitted once. Click any swatch to copy its variable. Values are read back from the browser, so they follow the theme and the Playground."
          >
            <NeutralScale />
            <AccentScale />
            <StatusScales />
          </Part>
          <Part
            label="Semantic tokens"
            note="Every role in both themes, rendered side by side. The small label shows which primitive each one points at."
          >
            <SemanticColors />
          </Part>
          <Part
            label="Measured contrast"
            note="Computed live from the painted colors, in both themes. Text needs 4.5:1; focus rings and control borders need 3:1."
          >
            <ContrastTable />
          </Part>
        </div>
      </Section>

      <Section
        id="typography"
        index={index('typography')}
        title="Typography"
        note="Geist for reading, Geist Mono for labels and numbers. Headlines are large and tight; small uppercase mono labels carry the editorial feel."
      >
        <div className="grid grid-cols-[minmax(0,1fr)] gap-16">
          <Part label="Families">
            <FontFamilies />
          </Part>
          <Part
            label="Roles"
            note="The scale is used through components: Heading and Text map each role to tokens so pages never pick sizes by hand."
          >
            <TypeRoles />
          </Part>
          <Part
            label="Size scale"
            note="One row per token, set in its real size."
          >
            <TypeScale />
          </Part>
          <Part label="Weight, leading and tracking">
            <TypeDetails />
          </Part>
        </div>
      </Section>

      <Section
        id="spacing"
        index={index('spacing')}
        title="Spacing"
        note="A 4px base. Tailwind multiplies it, so p-4 is 16px."
      >
        <SpacingScale />
      </Section>

      <Section
        id="radius"
        index={index('radius')}
        title="Radius"
        note="Small and square-ish. One base variable drives every step."
      >
        <RadiusScale />
      </Section>

      <Section
        id="shadow"
        index={index('shadow')}
        title="Shadow"
        note="Only for what floats."
      >
        <ShadowScale />
      </Section>

      <Section
        id="motion"
        index={index('motion')}
        title="Motion"
        note="Durations and easings as tokens, with reduced motion respected globally."
      >
        <MotionScale />
      </Section>

      <Section
        id="extend"
        index={index('extend')}
        title="Extend"
        note="Adding a token is a JSON edit and one CSS line."
      >
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
          <p className="max-w-[62ch] text-base">
            The pipeline is the extension point. Add the token, rebuild, map it
            once, and it exists in CSS, Tailwind, TypeScript and these docs. A
            test fails if a new semantic color is not grouped on this page.
          </p>
          <CodeBlock
            code={EXTEND}
            label="How to add a token"
            className="rounded-md border border-border"
          />
        </div>
      </Section>
    </>
  )
}
