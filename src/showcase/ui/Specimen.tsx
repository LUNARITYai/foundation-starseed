import { useId, useMemo, useState } from 'react'
import { Code } from 'lucide-react'

import { Button } from '@/components'
import { ThemeScope } from '@/docs/tokens'
import { cn } from '@/lib/utils'
import { toJsx, type ExampleDoc } from '../registry'
import { CodeBlock } from './CodeBlock'
import { InlineCode } from './InlineCode'
import { eyebrow } from './styles'

const LAYOUTS = {
  row: 'flex flex-wrap items-center gap-3',
  stack: 'grid max-w-sm content-start gap-4',
  fill: 'grid content-start gap-4',
} as const

/**
 * A live example on a bordered surface, with its source one click away. The
 * source is generated from the same elements that render, so the two can never
 * disagree. `split` shows the example in both themes side by side.
 */
export function Specimen({
  example,
  defaultOpen = false,
  split = false,
}: {
  example: ExampleDoc
  defaultOpen?: boolean
  split?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  const codeId = useId()
  const node = useMemo(() => example.render(), [example])
  const code = useMemo(() => example.code ?? toJsx(node), [example, node])
  const layout = LAYOUTS[example.layout ?? 'row']

  return (
    <figure className="overflow-hidden rounded-lg border border-border">
      <figcaption className="flex items-start justify-between gap-4 border-b border-border px-4 py-2">
        <div className="grid min-w-0 gap-0.5 py-1.5">
          <h4 className={cn(eyebrow, 'text-foreground')}>{example.title}</h4>
          {example.description && (
            <p className="text-sm text-muted-foreground">
              <InlineCode>{example.description}</InlineCode>
            </p>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          aria-expanded={open}
          aria-controls={codeId}
          onClick={() => setOpen((value) => !value)}
          className="-mr-2 shrink-0"
        >
          <Code aria-hidden />
          Code
        </Button>
      </figcaption>

      {split ? (
        <div className="grid sm:grid-cols-2">
          {(['light', 'dark'] as const).map((theme) => (
            <ThemeScope
              key={theme}
              theme={theme}
              className="border-border p-6 first:border-b sm:first:border-b-0 sm:first:border-r"
            >
              <p className={cn(eyebrow, 'mb-4')}>{theme}</p>
              <div className={layout}>{node}</div>
            </ThemeScope>
          ))}
        </div>
      ) : (
        <div className={cn('p-6 sm:p-8', layout)}>{node}</div>
      )}

      <div id={codeId} hidden={!open} className="border-t border-border">
        {open && <CodeBlock code={code} label={`${example.title} source`} />}
      </div>
    </figure>
  )
}
