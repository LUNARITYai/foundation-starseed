import * as React from 'react'
import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'
import { controlTransition, disabledState, focusRing } from '@/lib/styles'

// Items are joined outline buttons: heights and padding match Button, so a
// group lines up with it. Pressed is a selected value: muted surface, no accent.
const toggleGroupItemVariants = cva(
  [
    'inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap border border-input bg-transparent text-sm font-medium text-muted-foreground',
    'not-first:border-l-0 first:rounded-l-md last:rounded-r-md focus-visible:z-10',
    'hover:text-foreground data-[state=on]:bg-muted data-[state=on]:text-foreground',
    '[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
    controlTransition,
    focusRing,
    disabledState,
  ],
  {
    variants: {
      size: {
        sm: 'h-8 px-3',
        default: 'h-10 px-4',
        lg: 'h-12 px-6',
        icon: 'size-10',
      },
    },
    defaultVariants: { size: 'default' },
  },
)

type ToggleGroupSize = VariantProps<typeof toggleGroupItemVariants>['size']

const ToggleGroupSizeContext = React.createContext<ToggleGroupSize>('default')

// Omit that keeps the single / multiple union of the Radix props apart.
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown
  ? Omit<T, K>
  : never

type ToggleGroupProps = DistributiveOmit<
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root>,
  'orientation'
> & {
  /** Size of every item, matching Button's sizes. */
  size?: ToggleGroupSize
}

const ToggleGroup = React.forwardRef<
  React.ComponentRef<typeof ToggleGroupPrimitive.Root>,
  ToggleGroupProps
>(({ className, size, ...props }, ref) => (
  <ToggleGroupSizeContext.Provider value={size}>
    <ToggleGroupPrimitive.Root
      ref={ref}
      className={cn('inline-flex w-fit items-center', className)}
      {...props}
    />
  </ToggleGroupSizeContext.Provider>
))
ToggleGroup.displayName = 'ToggleGroup'

const ToggleGroupItem = React.forwardRef<
  React.ComponentRef<typeof ToggleGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item>
>(({ className, ...props }, ref) => {
  const size = React.useContext(ToggleGroupSizeContext)
  return (
    <ToggleGroupPrimitive.Item
      ref={ref}
      className={cn(toggleGroupItemVariants({ size }), className)}
      {...props}
    />
  )
})
ToggleGroupItem.displayName = 'ToggleGroupItem'

export { ToggleGroup, ToggleGroupItem, toggleGroupItemVariants }
export type { ToggleGroupProps }
