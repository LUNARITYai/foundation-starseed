import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react'

import { cn } from '@/lib/utils'
import { buttonVariants } from './Button'

type PaginationRangeItem = number | 'ellipsis'

/**
 * The page numbers to show: the first, the last, the current page and its
 * siblings, with 'ellipsis' for each gap.
 */
function getPaginationRange(
  page: number,
  pageCount: number,
  siblingCount = 1,
): PaginationRangeItem[] {
  const current = Math.min(Math.max(page, 1), pageCount)
  const range: PaginationRangeItem[] = []
  let previous = 0
  for (let n = 1; n <= pageCount; n++) {
    const shown =
      n === 1 || n === pageCount || Math.abs(n - current) <= siblingCount
    if (!shown) continue
    // An ellipsis standing for one page saves no room, so show the page.
    if (n - previous === 2) range.push(n - 1)
    else if (n - previous > 2) range.push('ellipsis')
    range.push(n)
    previous = n
  }
  return range
}

interface PaginationProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'children'
> {
  /** The current page, counted from 1. */
  page: number
  pageCount: number
  /** Called with the page the user asked for. */
  onPageChange?: (page: number) => void
  /** How many pages to show on each side of the current one. Default 1. */
  siblingCount?: number
  /** Renders pages as links to these URLs instead of buttons. */
  getHref?: (page: number) => string
}

const Pagination = forwardRef<HTMLElement, PaginationProps>(
  (
    {
      className,
      page,
      pageCount,
      onPageChange,
      siblingCount,
      getHref,
      ...props
    },
    ref,
  ) => {
    // A link when there is a URL for the page, otherwise a button.
    const control = (
      target: number,
      {
        children,
        ...attributes
      }: HTMLAttributes<HTMLElement> & { children: ReactNode },
    ) => {
      const disabled = target < 1 || target > pageCount
      const change = () => {
        if (target !== page) onPageChange?.(target)
      }

      return getHref && !disabled ? (
        <a
          {...attributes}
          href={getHref(target)}
          onClick={(event) => {
            // A modified click opens a new tab, so this page stays put.
            const modified =
              event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
            if (!modified) change()
          }}
        >
          {children}
        </a>
      ) : (
        <button
          {...attributes}
          type="button"
          disabled={disabled}
          onClick={change}
        >
          {children}
        </button>
      )
    }
    const step = (target: number, label: string, icon: ReactNode) => (
      <li>
        {control(target, {
          'aria-label': label,
          className: buttonVariants({ variant: 'ghost', size: 'icon' }),
          children: icon,
        })}
      </li>
    )

    return (
      <nav
        ref={ref}
        aria-label="Pagination"
        className={cn('text-sm', className)}
        {...props}
      >
        <ul className="flex flex-wrap items-center gap-1">
          {step(page - 1, 'Previous page', <ChevronLeft aria-hidden />)}
          {getPaginationRange(page, pageCount, siblingCount).map(
            (item, index) =>
              item === 'ellipsis' ? (
                // There is at most one gap on each side of the current page.
                <li key={index === 1 ? 'gap-start' : 'gap-end'}>
                  <span className="flex size-10 items-center justify-center text-muted-foreground">
                    <MoreHorizontal className="size-4" aria-hidden />
                    <span className="sr-only">More pages</span>
                  </span>
                </li>
              ) : (
                <li key={item}>
                  {control(item, {
                    'aria-label': `Page ${item}`,
                    'aria-current': item === page ? 'page' : undefined,
                    className: cn(
                      buttonVariants({ variant: 'ghost' }),
                      // The current page carries the accent bar of an active tab.
                      'relative min-w-10 px-3 tabular-nums text-muted-foreground hover:text-foreground',
                      'aria-[current=page]:text-foreground aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-2 aria-[current=page]:after:bottom-0 aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-accent-strong',
                    ),
                    children: item,
                  })}
                </li>
              ),
          )}
          {step(page + 1, 'Next page', <ChevronRight aria-hidden />)}
        </ul>
      </nav>
    )
  },
)
Pagination.displayName = 'Pagination'

export { Pagination, getPaginationRange }
export type { PaginationProps }
