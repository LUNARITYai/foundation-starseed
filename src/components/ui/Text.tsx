import { forwardRef, type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/**
 * Body copy roles. `label` is the small uppercase mono style used for
 * eyebrows, metadata and token names; it is the editorial counterpart to the
 * headings and the only place `tracking-label` is meant to appear.
 */
const textVariants = cva('', {
  variants: {
    variant: {
      lead: 'text-lg leading-normal text-pretty sm:text-xl',
      body: 'text-base leading-normal text-pretty',
      small: 'text-sm leading-normal',
      caption: 'text-xs leading-normal',
      label: 'font-mono text-xs uppercase tracking-label',
    },
    tone: {
      default: 'text-foreground',
      muted: 'text-muted-foreground',
    },
  },
  defaultVariants: { variant: 'body', tone: 'default' },
})

type TextProps = HTMLAttributes<HTMLElement> &
  VariantProps<typeof textVariants> & {
    /** The element to render. Defaults to `p`. */
    as?: 'p' | 'span' | 'div'
  }

const Text = forwardRef<HTMLElement, TextProps>(
  ({ as: Tag = 'p', variant, tone, className, ...props }, ref) => (
    <Tag
      // The union of element types cannot be narrowed to one ref type here.
      ref={ref as never}
      className={cn(
        textVariants({
          variant,
          // Labels and captions read as secondary unless told otherwise.
          tone:
            tone ??
            (variant === 'label' || variant === 'caption'
              ? 'muted'
              : 'default'),
        }),
        className,
      )}
      {...props}
    />
  ),
)
Text.displayName = 'Text'

export { Text, textVariants }
export type { TextProps }
