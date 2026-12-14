import type { ReactNode } from 'react'

/** Display order of the groups in the component catalog. */
export const GROUPS = [
  'Typography',
  'Layout',
  'Actions',
  'Forms',
  'Data display',
  'Feedback',
  'Navigation',
  'Overlays',
] as const

export type Group = (typeof GROUPS)[number]

export interface ExampleDoc {
  title: string
  description?: string
  /**
   * How the specimen arranges what `render` returns: `row` wraps items in a
   * line (default), `stack` stacks them in a narrow column, `fill` gives them
   * the full width.
   */
  layout?: 'row' | 'stack' | 'fill'
  render: () => ReactNode
  /**
   * Replaces the generated snippet. Only needed where the JSX alone cannot
   * tell the story, such as event handlers.
   */
  code?: string
}

export interface ComponentDoc {
  name: string
  /** Path under `src/components`, e.g. `ui/Button.tsx`. A test keeps this honest. */
  source: string
  group: Group
  /** What it is and when to reach for it, in a sentence or two. */
  summary: string
  /** Keyboard and assistive-technology behavior. */
  a11y?: string
  /**
   * Exports to show in the import line. By default these are the exports whose
   * name starts with `name` (Dialog, DialogContent, ...); set this for
   * components that do not follow the convention.
   */
  imports?: string[]
  /** Icons used by the examples, listed for the generated import line. */
  icons?: string[]
  examples: ExampleDoc[]
}

/** Identity helper that gives docs files type checking and completion. */
export const defineDoc = (doc: ComponentDoc): ComponentDoc => doc
