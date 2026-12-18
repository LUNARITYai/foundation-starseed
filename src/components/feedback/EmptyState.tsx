import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import { Heading, type HeadingProps } from '../ui/Heading'

// No border or background of its own, so it sits in a Card, a table cell or a page.
const EmptyState = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'mx-auto flex w-full max-w-sm flex-col items-center gap-2 px-4 py-10 text-center text-foreground',
        className,
      )}
      {...props}
    />
  ),
)
EmptyState.displayName = 'EmptyState'

// Decorative: the title carries the meaning.
const EmptyStateMedia = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    aria-hidden="true"
    className={cn(
      'mb-2 flex size-10 items-center justify-center rounded-md bg-muted text-muted-foreground [&>svg]:size-5',
      className,
    )}
    {...props}
  />
))
EmptyStateMedia.displayName = 'EmptyStateMedia'

// The level comes from the caller (`as`), so the page outline stays correct.
const EmptyStateTitle = forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ size = 'h5', ...props }, ref) => (
    <Heading ref={ref} size={size} {...props} />
  ),
)
EmptyStateTitle.displayName = 'EmptyStateTitle'

const EmptyStateDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-sm leading-relaxed text-muted-foreground', className)}
    {...props}
  />
))
EmptyStateDescription.displayName = 'EmptyStateDescription'

const EmptyStateActions = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'mt-3 flex flex-wrap items-center justify-center gap-2',
      className,
    )}
    {...props}
  />
))
EmptyStateActions.displayName = 'EmptyStateActions'

export {
  EmptyState,
  EmptyStateMedia,
  EmptyStateTitle,
  EmptyStateDescription,
  EmptyStateActions,
}
