import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  Bell,
  CircleAlert,
  CircleCheck,
  Info,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const alertVariants = cva(
  'relative grid w-full grid-cols-[1rem_1fr] items-start gap-x-3 rounded-lg border bg-surface p-4 text-foreground [&>svg]:mt-0.5 [&>svg]:size-4',
  {
    variants: {
      variant: {
        default: 'border-border [&>svg]:text-muted-foreground',
        info: 'border-info/40 [&>svg]:text-info',
        success: 'border-success/40 [&>svg]:text-success',
        warning: 'border-warning/40 [&>svg]:text-warning',
        destructive: 'border-destructive/40 [&>svg]:text-destructive',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

type AlertVariant = NonNullable<VariantProps<typeof alertVariants>['variant']>

const alertIcons: Record<AlertVariant, LucideIcon> = {
  default: Bell,
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  destructive: CircleAlert,
}

type AlertProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof alertVariants> & {
    /** Replaces the variant's icon; pass `null` to hide it. */
    icon?: ReactNode
  }

const Alert = forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant, icon, children, ...props }, ref) => {
    const key: AlertVariant = variant ?? 'default'
    const Icon = alertIcons[key]
    // Problems interrupt assistive tech; neutral notes wait their turn.
    const role = key === 'destructive' || key === 'warning' ? 'alert' : 'status'

    return (
      <div
        ref={ref}
        role={role}
        className={cn(
          alertVariants({ variant }),
          icon === null && 'grid-cols-1',
          className,
        )}
        {...props}
      >
        {icon === undefined ? <Icon aria-hidden /> : icon}
        <div className={cn('grid gap-1', icon !== null && 'col-start-2')}>
          {children}
        </div>
      </div>
    )
  },
)
Alert.displayName = 'Alert'

// Not a heading: an alert's role already announces it, and a fixed heading level
// would break the outline of whatever page it is placed in.
const AlertTitle = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'text-sm font-medium leading-snug tracking-tight',
        className,
      )}
      {...props}
    />
  ),
)
AlertTitle.displayName = 'AlertTitle'

const AlertDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'text-sm text-muted-foreground [&_p]:leading-relaxed',
      className,
    )}
    {...props}
  />
))
AlertDescription.displayName = 'AlertDescription'

export { Alert, AlertTitle, AlertDescription, alertVariants }
export type { AlertProps }
