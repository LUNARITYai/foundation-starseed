import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type ProgressProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** 0 to `max`. Leave it out for an indeterminate bar. */
  value?: number | null
  max?: number
}

/**
 * Determinate or indeterminate progress bar. It needs an accessible name:
 * pass `aria-label` or `aria-labelledby`.
 */
const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  ({ value = null, max = 100, className, ...props }, ref) => {
    const determinate = value !== null
    const percent = determinate
      ? Math.min(100, Math.max(0, (value / max) * 100))
      : 100

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={determinate ? value : undefined}
        className={cn(
          'h-1.5 w-full overflow-hidden rounded-full bg-muted',
          className,
        )}
        {...props}
      >
        <div
          className={cn(
            'h-full rounded-full bg-primary transition-[width] duration-slow',
            !determinate && 'animate-pulse',
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    )
  },
)
Progress.displayName = 'Progress'

export { Progress }
export type { ProgressProps }
