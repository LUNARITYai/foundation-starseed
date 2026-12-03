import { Fragment, type ReactNode } from 'react'
import { Check, Copy } from 'lucide-react'

import { Button } from '@/components'
import { useCopy } from '@/docs/tokens/useCopy'
import { cn } from '@/lib/utils'

// Tags, attribute names, strings and line comments. Monochrome on purpose:
// weight and tone separate the parts, the accent stays rare.
const TOKEN =
  /(<\/?[A-Za-z][\w.]*|\/?>)|("[^"\n]*"|'[^'\n]*')|(\b[A-Za-z][\w-]*)(?==)|(\/\/[^\n]*)/g

function highlight(code: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let last = 0
  for (const match of code.matchAll(TOKEN)) {
    const at = match.index
    if (at > last) nodes.push(code.slice(last, at))
    const [text, tag, string, attribute, comment] = match
    const className = tag
      ? 'font-medium text-foreground'
      : string
        ? 'text-foreground'
        : attribute
          ? 'text-muted-foreground'
          : comment
            ? 'italic text-muted-foreground'
            : undefined
    nodes.push(
      <span key={at} className={className}>
        {text}
      </span>,
    )
    last = at + text.length
  }
  if (last < code.length) nodes.push(code.slice(last))
  return nodes.map((node, i) => <Fragment key={i}>{node}</Fragment>)
}

/** A copyable, horizontally scrollable code listing. */
export function CodeBlock({
  code,
  label,
  className,
}: {
  code: string
  /** Accessible name for the scrollable region. */
  label: string
  className?: string
}) {
  const { copied, copy } = useCopy()

  return (
    <div className={cn('relative min-w-0 bg-muted', className)}>
      <pre
        tabIndex={0}
        aria-label={label}
        className="overflow-x-auto p-4 pr-14 font-mono text-xs leading-relaxed text-foreground outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <code>{highlight(code)}</code>
      </pre>
      <Button
        variant="ghost"
        size="sm"
        className="absolute right-2 top-2 size-8 px-0"
        aria-label="Copy code"
        onClick={() => copy(code)}
      >
        {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
      </Button>
      <span role="status" className="sr-only">
        {copied ? 'Copied to clipboard' : ''}
      </span>
    </div>
  )
}
