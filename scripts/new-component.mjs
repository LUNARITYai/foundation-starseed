#!/usr/bin/env node
/**
 * Scaffold a component with everything the system expects:
 *   src/components/<dir>/<Name>.tsx          forwardRef + cva + cn
 *   src/components/<dir>/<Name>.test.tsx     behaviour + axe
 *   src/components/<dir>/<Name>.stories.tsx  Storybook, grouped like the app
 *   src/showcase/docs/<Name>.docs.tsx        entry in the showcase catalog
 * and wires up the export in src/components/index.ts and the variants name in
 * eslint.config.js.
 *
 *   pnpm new:component Callout --group Feedback --dir feedback
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

const GROUPS = [
  'Typography',
  'Layout',
  'Actions',
  'Forms',
  'Data display',
  'Feedback',
  'Navigation',
  'Overlays',
]
const DIRS = ['ui', 'layout', 'feedback', 'form']

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    group: { type: 'string', default: 'Data display' },
    dir: { type: 'string', default: 'ui' },
  },
})

const [name] = positionals
const fail = (message) => {
  console.error(`new:component: ${message}`)
  process.exit(1)
}

if (!name || !/^[A-Z][A-Za-z0-9]+$/.test(name)) {
  fail('give a PascalCase name, e.g. `pnpm new:component Callout`')
}
if (!GROUPS.includes(values.group)) {
  fail(`--group must be one of: ${GROUPS.join(', ')}`)
}
if (!DIRS.includes(values.dir)) {
  fail(`--dir must be one of: ${DIRS.join(', ')}`)
}

const root = resolve(import.meta.dirname, '..')
const dir = join(root, 'src/components', values.dir)
const files = {
  component: join(dir, `${name}.tsx`),
  test: join(dir, `${name}.test.tsx`),
  story: join(dir, `${name}.stories.tsx`),
  docs: join(root, 'src/showcase/docs', `${name}.docs.tsx`),
}
for (const file of Object.values(files)) {
  if (existsSync(file)) fail(`${file} already exists`)
}

const variants = `${name[0].toLowerCase()}${name.slice(1)}Variants`

writeFileSync(
  files.component,
  `import { forwardRef, type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const ${variants} = cva('rounded-md border border-border p-4 text-sm', {
  variants: {
    tone: {
      default: 'bg-card text-card-foreground',
      muted: 'bg-muted text-muted-foreground',
    },
  },
  defaultVariants: { tone: 'default' },
})

type ${name}Props = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof ${variants}>

const ${name} = forwardRef<HTMLDivElement, ${name}Props>(
  ({ className, tone, ...props }, ref) => (
    <div ref={ref} className={cn(${variants}({ tone }), className)} {...props} />
  ),
)
${name}.displayName = '${name}'

export { ${name}, ${variants} }
export type { ${name}Props }
`,
)

writeFileSync(
  files.test,
  `import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { ${name} } from './${name}'

describe('${name}', () => {
  it('renders its children', () => {
    render(<${name}>Content</${name}>)
    expect(screen.getByText('Content')).toBeInTheDocument()
  })

  it('merges a custom class and forwards the ref', () => {
    let node: HTMLDivElement | null = null
    render(
      <${name}
        ref={(el) => {
          node = el
        }}
        className="mt-2"
      >
        Content
      </${name}>,
    )
    expect(node).toBeInstanceOf(HTMLDivElement)
    expect(screen.getByText('Content')).toHaveClass('mt-2')
  })

  it('has no axe violations', async () => {
    const { container } = render(<${name}>Content</${name}>)
    await expectNoAxeViolations(container)
  })
})
`,
)

writeFileSync(
  files.story,
  `import type { Meta, StoryObj } from '@storybook/react-vite'
import { ${name} } from './${name}'

const meta = {
  title: '${values.group}/${name}',
  component: ${name},
  tags: ['autodocs'],
  args: { children: '${name}' },
  argTypes: { tone: { control: 'inline-radio', options: ['default', 'muted'] } },
} satisfies Meta<typeof ${name}>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Muted: Story = { args: { tone: 'muted' } }
`,
)

writeFileSync(
  files.docs,
  `import { ${name} } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: '${name}',
  source: '${values.dir}/${name}.tsx',
  group: '${values.group}',
  summary: 'One sentence: what it is for and when to use it.',
  a11y: 'Describe the keyboard and screen reader behavior, or remove this line.',
  examples: [
    {
      title: 'Tones',
      render: () => (
        <>
          <${name}>Default</${name}>
          <${name} tone="muted">Muted</${name}>
        </>
      ),
    },
  ],
})
`,
)

// Wire the export and the eslint allowlist.
const indexPath = join(root, 'src/components/index.ts')
const index = readFileSync(indexPath, 'utf8')
writeFileSync(
  indexPath,
  `${index.trimEnd()}
export { ${name}, ${variants} } from './${values.dir}/${name}'
export type { ${name}Props } from './${values.dir}/${name}'
`,
)

const eslintPath = join(root, 'eslint.config.js')
const eslint = readFileSync(eslintPath, 'utf8')
const marker = 'allowExportNames: ['
if (!eslint.includes(marker))
  fail('could not find allowExportNames in eslint.config.js')
writeFileSync(eslintPath, eslint.replace(marker, `${marker}'${variants}', `))

console.log(`Created ${name} (${values.group}):`)
for (const file of Object.values(files))
  console.log('  ' + file.replace(root + '/', ''))
console.log('Updated src/components/index.ts and eslint.config.js')
console.log('Next: pnpm format && pnpm test && pnpm lint')
