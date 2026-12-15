import { forwardRef, type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/** The fill: ink by default, or a status color once the outcome is known. */
const progressVariants = cva(
  'h-full rounded-full transition-[width] duration-slow',
  {
    variants: {
      variant: {
        default: 'bg-primary',
        success: 'bg-success',
        destructive: 'bg-destructive',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

type ProgressProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
  VariantProps<typeof progressVariants> & {
    /** 0 to `max`. Leave it out for an indeterminate bar. */
    value?: number | null
    max?: number
  }

/**
 * Determinate or indeterminate progress bar. It needs an accessible name:
 * pass `aria-label` or `aria-labelledby`. A status variant never stands alone:
 * say what happened in text next to it.
 */
const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  ({ value = null, max = 100, variant, className, ...props }, ref) => {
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
            progressVariants({ variant }),
            !determinate && 'animate-pulse',
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    )
  },
)
Progress.displayName = 'Progress'

export { Progress, progressVariants }
export type { ProgressProps }
