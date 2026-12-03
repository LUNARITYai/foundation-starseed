import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

/** A keyboard key or shortcut, e.g. `<Kbd>⌘K</Kbd>`. */
const Kbd = forwardRef<HTMLElement, HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <kbd
      ref={ref}
      className={cn(
        'inline-flex h-5 min-w-5 items-center justify-center rounded-sm border border-border-strong bg-muted px-1.5 font-mono text-xs font-medium text-muted-foreground',
        className,
      )}
      {...props}
    />
  ),
)
Kbd.displayName = 'Kbd'

export { Kbd }
