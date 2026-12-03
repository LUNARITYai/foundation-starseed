import * as React from 'react'

import { cn } from '@/lib/utils'

/** Placeholder block for loading states. Hidden from assistive tech: mark the loading region with `aria-busy` instead. */
const Skeleton = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    aria-hidden
    className={cn('animate-pulse rounded-md bg-muted', className)}
    {...props}
  />
))
Skeleton.displayName = 'Skeleton'

export { Skeleton }
