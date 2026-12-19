import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'
import { Spinner } from '../feedback/Spinner'
import { controlTransition, disabledState, focusRing } from '@/lib/styles'

const buttonVariants = cva(
  [
    'inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-transparent text-sm font-medium',
    '[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
    controlTransition,
    focusRing,
    disabledState,
  ],
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/85',
        accent: 'bg-accent text-accent-foreground hover:bg-accent/85',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/85',
        outline: 'border-input bg-transparent hover:bg-muted',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-muted',
        ghost: 'hover:bg-muted',
        link: 'rounded-sm text-foreground underline underline-offset-4 decoration-border-strong hover:text-accent-strong hover:decoration-accent-strong',
      },
      size: {
        sm: 'h-8 px-3',
        default: 'h-10 px-4',
        lg: 'h-12 px-6',
        icon: 'size-10',
      },
    },
    compoundVariants: [
      // Links are inline text: no fixed height or padding at any size.
      { variant: 'link', size: ['sm', 'default', 'lg'], class: 'h-auto px-0' },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  /** Shows a spinner, sets `aria-busy` and disables the button. */
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const classes = cn(
      buttonVariants({ variant, size }),
      loading &&
        'cursor-progress disabled:cursor-progress disabled:opacity-100',
      className,
    )

    if (asChild) {
      return (
        <Slot className={classes} ref={ref} {...props}>
          {children}
        </Slot>
      )
    }

    return (
      <button
        className={classes}
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading && (
          <Spinner
            aria-hidden
            size={size === 'sm' || size === 'lg' ? size : 'default'}
          />
        )}
        {children}
      </button>
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
