import * as React from 'react'
import * as SliderPrimitive from '@radix-ui/react-slider'

import { FieldContext } from '@/components/form/field-context'
import { cn } from '@/lib/utils'
import { controlTransition, focusRing } from '@/lib/styles'

type SliderProps = React.ComponentPropsWithoutRef<
  typeof SliderPrimitive.Root
> & {
  /** Accessible name of each thumb, in value order. */
  thumbLabels?: string[]
}

const Slider = React.forwardRef<
  React.ComponentRef<typeof SliderPrimitive.Root>,
  SliderProps
>(
  (
    {
      className,
      thumbLabels,
      id,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      'aria-required': ariaRequired,
      ...props
    },
    ref,
  ) => {
    const field = React.useContext(FieldContext)
    const labelledBy =
      ariaLabelledBy ??
      (field && field.controlId === id ? field.labelId : undefined)

    const thumbCount = (props.value ?? props.defaultValue ?? [0]).length
    const range = thumbCount > 1
    const labels = thumbLabels ?? (range ? ['Minimum', 'Maximum'] : [])

    return (
      <SliderPrimitive.Root
        ref={ref}
        // A range is one named group holding two separately named thumbs.
        role={range && (labelledBy || ariaLabel) ? 'group' : undefined}
        aria-label={range ? ariaLabel : undefined}
        aria-labelledby={range ? labelledBy : undefined}
        className={cn(
          // As tall as an Input, so the two line up in a row.
          'relative flex h-10 w-full touch-none select-none items-center',
          'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
          className,
        )}
        {...props}
      >
        <SliderPrimitive.Track className="relative h-1.5 grow overflow-hidden rounded-full bg-muted">
          <SliderPrimitive.Range className="absolute h-full bg-primary" />
        </SliderPrimitive.Track>
        {Array.from({ length: thumbCount }, (_, index) => (
          <SliderPrimitive.Thumb
            key={index}
            id={index === 0 ? id : undefined}
            aria-label={labels[index] ?? ariaLabel}
            aria-labelledby={range || labels[index] ? undefined : labelledBy}
            aria-describedby={ariaDescribedBy}
            aria-invalid={ariaInvalid}
            aria-required={ariaRequired}
            aria-disabled={props.disabled || undefined}
            className={cn(
              'block size-4 shrink-0 cursor-pointer rounded-full border border-primary bg-background',
              'aria-[invalid=true]:border-destructive data-[disabled]:cursor-not-allowed',
              controlTransition,
              focusRing,
            )}
          />
        ))}
      </SliderPrimitive.Root>
    )
  },
)
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }
export type { SliderProps }
