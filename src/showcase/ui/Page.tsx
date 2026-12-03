import { useId, type ReactNode } from 'react'

import { cn } from '@/lib/utils'
import { eyebrow } from './styles'

/** Title block at the top of every view except the hero. One `h1` per view. */
export function PageHeader({
  index,
  label,
  title,
  children,
}: {
  index: string
  label: string
  title: ReactNode
  children?: ReactNode
}) {
  return (
    <header className="grid gap-6 pb-12 pt-12 sm:pb-16 sm:pt-16 lg:pt-20">
      <p className={eyebrow}>
        <span className="text-foreground">{index}</span>
        <span aria-hidden className="mx-2">
          /
        </span>
        {label}
      </p>
      <h1
        tabIndex={-1}
        className="max-w-[16ch] text-[clamp(2.5rem,8.5vw,5.5rem)] font-semibold leading-[0.95] tracking-tighter outline-none"
      >
        {title}
      </h1>
      {children && (
        <p className="max-w-[56ch] text-base text-muted-foreground sm:text-lg">
          {children}
        </p>
      )}
    </header>
  )
}

/**
 * Numbered section: a hairline rule, a mono label column and the content.
 * The label column collapses above the content on small screens.
 */
export function Section({
  index,
  title,
  note,
  id,
  level = 2,
  layout = 'split',
  className,
  children,
}: {
  index: string
  title: string
  note?: ReactNode
  id?: string
  /** Heading level of the title, so nested sections keep a correct outline. */
  level?: 2 | 3
  /** `split` puts the label beside the content; `stacked` puts it above. */
  layout?: 'split' | 'stacked'
  className?: string
  children: ReactNode
}) {
  const titleId = useId()
  const Heading = level === 2 ? 'h2' : 'h3'
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn(
        'scroll-mt-28 border-t border-border-strong py-10 sm:py-14',
        'grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-8',
        layout === 'split' && 'lg:grid-cols-[13rem_minmax(0,1fr)]',
        className,
      )}
    >
      <div
        className={cn(
          'grid content-start gap-3',
          layout === 'split' && 'lg:sticky lg:top-24 lg:self-start',
        )}
      >
        <Heading id={titleId} className={cn(eyebrow, 'text-foreground')}>
          <span className="mr-3 text-muted-foreground">{index}</span>
          {title}
        </Heading>
        {note && (
          <p className="max-w-[40ch] text-sm text-muted-foreground">{note}</p>
        )}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}
