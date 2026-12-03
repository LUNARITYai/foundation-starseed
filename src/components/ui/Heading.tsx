import { forwardRef, type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/**
 * Visual size is separate from the element, so the document outline can be
 * correct (one h1, then h2, ...) while the look is chosen for the layout.
 * Without an explicit `size` the tag decides: h1 renders as `h1`, and so on.
 */
const headingVariants = cva('font-semibold text-balance', {
  variants: {
    size: {
      display: 'text-5xl leading-none tracking-tighter sm:text-6xl lg:text-7xl',
      h1: 'text-4xl leading-tight tracking-tighter sm:text-5xl',
      h2: 'text-3xl leading-tight tracking-tight sm:text-4xl',
      h3: 'text-2xl leading-snug tracking-tight',
      h4: 'text-xl leading-snug tracking-tight',
      h5: 'text-base leading-snug tracking-normal',
    },
  },
  defaultVariants: { size: 'h2' },
})

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
type HeadingSize = NonNullable<VariantProps<typeof headingVariants>['size']>

type HeadingProps = HTMLAttributes<HTMLHeadingElement> &
  VariantProps<typeof headingVariants> & {
    /** The element to render. Defaults to `h2`. */
    as?: HeadingTag
  }

const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ as: Tag = 'h2', size, className, ...props }, ref) => {
    // h6 has no size of its own: it shares h5's.
    const fallback: HeadingSize = Tag === 'h6' ? 'h5' : Tag
    return (
      <Tag
        ref={ref}
        className={cn(headingVariants({ size: size ?? fallback }), className)}
        {...props}
      />
    )
  },
)
Heading.displayName = 'Heading'

export { Heading, headingVariants }
export type { HeadingProps }
