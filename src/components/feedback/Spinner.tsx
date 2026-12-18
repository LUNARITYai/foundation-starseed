import { forwardRef, type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { LoaderCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

// Sizes follow Button's sm, default and lg. The `!` wins over Button's
// `[&_svg]:size-4` when a Spinner sits inside one.
const spinnerVariants = cva(
  'motion-safe:animate-spin motion-reduce:animate-pulse motion-reduce:[animation-iteration-count:infinite]! motion-reduce:[animation-duration:var(--ds-motion-duration-slow,1.5s)]!',
  {
    variants: {
      size: {
        sm: 'size-3.5!',
        default: 'size-4!',
        lg: 'size-5!',
      },
    },
    defaultVariants: { size: 'default' },
  },
)

type SpinnerProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> &
  VariantProps<typeof spinnerVariants> & {
    /** Accessible name announced for the status. */
    label?: string
  }

/**
 * Work of unknown length. Standalone it is a status with a label; with
 * `aria-hidden` (for example inside a busy Button) it is purely visual.
 */
const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(
  ({ className, size, label = 'Loading', ...props }, ref) => {
    const hidden =
      props['aria-hidden'] === true || props['aria-hidden'] === 'true'
    return (
      <span
        ref={ref}
        data-spinner=""
        role={hidden ? undefined : 'status'}
        aria-label={hidden ? undefined : label}
        className={cn('inline-flex items-center justify-center', className)}
        {...props}
      >
        <LoaderCircle className={spinnerVariants({ size })} aria-hidden />
        {!hidden && <span className="sr-only">{label}</span>}
      </span>
    )
  },
)
Spinner.displayName = 'Spinner'

export { Spinner, spinnerVariants }
export type { SpinnerProps }
