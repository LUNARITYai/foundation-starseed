import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { ChevronDown, PanelLeft } from 'lucide-react'

import { cn } from '@/lib/utils'
import {
  controlTransition,
  currentBar,
  disabledState,
  focusRing,
} from '@/lib/styles'
import { useControllableValue } from '@/hooks/useControllableValue'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './collapsible'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from './sheet'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './tooltip'

// Matches Tailwind's `md` breakpoint: below it the sidebar is a sheet.
const NARROW_QUERY = '(max-width: 767px)'

interface SidebarContextValue {
  /** Expanded on desktop; false is the icon rail. */
  open: boolean
  setOpen: (open: boolean) => void
  /** Narrow screen: the sidebar lives in a sheet. */
  mobile: boolean
  mobileOpen: boolean
  setMobileOpen: (open: boolean) => void
  /** Collapse or expand on desktop, open or close the sheet on mobile. */
  toggle: () => void
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context)
    throw new Error('useSidebar must be used inside SidebarProvider')
  return context
}

interface SidebarProviderProps extends React.ComponentPropsWithoutRef<'div'> {
  /** Expanded (true) or collapsed to the rail (false). Makes it controlled. */
  open?: boolean
  /** Initial state when uncontrolled. The component does not persist it. */
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Forces the narrow layout on or off; by default it follows the viewport. */
  mobile?: boolean
}

const SidebarProvider = React.forwardRef<HTMLDivElement, SidebarProviderProps>(
  (
    { open, defaultOpen = true, onOpenChange, mobile, className, ...props },
    ref,
  ) => {
    const narrow = useMediaQuery(NARROW_QUERY)
    const [current, setCurrent] = useControllableValue(
      open !== undefined,
      open,
      defaultOpen,
    )
    const [mobileOpen, setMobileOpen] = React.useState(false)
    const isOpen = current ?? true
    const isMobile = mobile ?? narrow

    const setOpen = React.useCallback(
      (next: boolean) => {
        setCurrent(next)
        onOpenChange?.(next)
      },
      [setCurrent, onOpenChange],
    )

    const value = React.useMemo<SidebarContextValue>(
      () => ({
        open: isOpen,
        setOpen,
        mobile: isMobile,
        mobileOpen,
        setMobileOpen,
        toggle: () => (isMobile ? setMobileOpen((v) => !v) : setOpen(!isOpen)),
      }),
      [isOpen, setOpen, isMobile, mobileOpen],
    )

    return (
      <SidebarContext.Provider value={value}>
        <TooltipProvider delayDuration={0}>
          <div ref={ref} className={cn('flex min-h-0', className)} {...props} />
        </TooltipProvider>
      </SidebarContext.Provider>
    )
  },
)
SidebarProvider.displayName = 'SidebarProvider'

const sidebarPanel = 'flex h-full flex-col bg-background text-foreground'

const Sidebar = React.forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<'nav'>
>(({ className, 'aria-label': label = 'Main', children, ...props }, ref) => {
  const { open, mobile, mobileOpen, setMobileOpen } = useSidebar()

  if (mobile) {
    return (
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="gap-0 p-0">
          <SheetTitle className="sr-only">{label}</SheetTitle>
          <SheetDescription className="sr-only">
            Navigation for this app
          </SheetDescription>
          <nav
            ref={ref}
            aria-label={label}
            data-state="expanded"
            className={cn(sidebarPanel, 'min-h-0 flex-1', className)}
            {...props}
          >
            {children}
          </nav>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <nav
      ref={ref}
      aria-label={label}
      data-state={open ? 'expanded' : 'collapsed'}
      className={cn(
        sidebarPanel,
        'group/sidebar shrink-0 overflow-hidden border-r border-border',
        'motion-safe:transition-[width] motion-safe:duration-normal',
        open ? 'w-64' : 'w-14',
        className,
      )}
      {...props}
    >
      {children}
    </nav>
  )
})
Sidebar.displayName = 'Sidebar'

const collapsedOnly = 'group-data-[state=collapsed]/sidebar'

const SidebarHeader = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<'div'>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col gap-2 border-b border-border p-3', className)}
    {...props}
  />
))
SidebarHeader.displayName = 'SidebarHeader'

const SidebarContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<'div'>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-1 flex-col gap-4 overflow-y-auto p-2', className)}
    {...props}
  />
))
SidebarContent.displayName = 'SidebarContent'

const SidebarFooter = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<'div'>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col gap-2 border-t border-border p-3', className)}
    {...props}
  />
))
SidebarFooter.displayName = 'SidebarFooter'

const groupLabel = 'px-2 py-1 text-xs font-medium text-muted-foreground'

/** A section of items. Its trigger collapses it; the rail always shows items. */
const SidebarGroup = React.forwardRef<
  React.ComponentRef<typeof Collapsible>,
  React.ComponentPropsWithoutRef<typeof Collapsible>
>(({ className, open, defaultOpen = true, onOpenChange, ...props }, ref) => {
  const sidebar = useSidebar()
  const rail = !sidebar.mobile && !sidebar.open
  const [current, setCurrent] = useControllableValue(
    open !== undefined,
    open,
    defaultOpen,
  )
  return (
    <Collapsible
      ref={ref}
      open={rail || (current ?? true)}
      onOpenChange={(next) => {
        setCurrent(next)
        onOpenChange?.(next)
      }}
      className={cn('flex flex-col gap-1', className)}
      {...props}
    />
  )
})
SidebarGroup.displayName = 'SidebarGroup'

/** A plain label for a group that does not collapse. */
const SidebarGroupLabel = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<'div'>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(groupLabel, `${collapsedOnly}:sr-only`, className)}
    {...props}
  />
))
SidebarGroupLabel.displayName = 'SidebarGroupLabel'

/** The label of a collapsible group, as a button with `aria-expanded`. */
const SidebarGroupTrigger = React.forwardRef<
  React.ComponentRef<typeof CollapsibleTrigger>,
  React.ComponentPropsWithoutRef<typeof CollapsibleTrigger>
>(({ className, children, ...props }, ref) => (
  <CollapsibleTrigger
    ref={ref}
    className={cn(
      groupLabel,
      'group/trigger flex items-center justify-between',
      `${collapsedOnly}:sr-only`,
      className,
    )}
    {...props}
  >
    {children}
    <ChevronDown
      aria-hidden
      className="size-4 transition-transform group-data-[state=closed]/trigger:-rotate-90 motion-reduce:transition-none"
    />
  </CollapsibleTrigger>
))
SidebarGroupTrigger.displayName = 'SidebarGroupTrigger'

const SidebarGroupContent = CollapsibleContent

const SidebarMenu = React.forwardRef<
  HTMLUListElement,
  React.ComponentPropsWithoutRef<'ul'>
>(({ className, ...props }, ref) => (
  <ul ref={ref} className={cn('flex flex-col gap-1', className)} {...props} />
))
SidebarMenu.displayName = 'SidebarMenu'

const sidebarItemVariants = cva(
  [
    'relative flex w-full cursor-pointer items-center gap-2 overflow-hidden rounded-md px-2 text-sm text-muted-foreground',
    'hover:bg-muted hover:text-foreground',
    '[&_svg]:size-4 [&_svg]:shrink-0',
    // In the rail only the icon shows; the label stays for assistive technology.
    `${collapsedOnly}:justify-center ${collapsedOnly}:[&>span]:sr-only`,
    'aria-[current=page]:font-medium aria-[current=page]:text-accent-strong',
    controlTransition,
    focusRing,
    disabledState,
    'aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
  ],
  {
    variants: {
      size: { default: 'h-9', sm: 'h-8' },
    },
    defaultVariants: { size: 'default' },
  },
)

interface SidebarItemProps
  extends
    React.ComponentPropsWithoutRef<'a'>,
    VariantProps<typeof sidebarItemVariants> {
  /** Render the child (a router link) instead of an `a`. */
  asChild?: boolean
  /** The current page: sets `aria-current="page"` and the accent. */
  active?: boolean
  /** Label shown in a tooltip while the sidebar is a rail. */
  tooltip?: React.ReactNode
}

const SidebarItem = React.forwardRef<HTMLAnchorElement, SidebarItemProps>(
  (
    {
      asChild = false,
      active = false,
      tooltip,
      size,
      className,
      onClick,
      ...props
    },
    ref,
  ) => {
    const { open, mobile, setMobileOpen } = useSidebar()
    const Comp = asChild ? Slot : 'a'
    const item = (
      <Comp
        ref={ref}
        aria-current={active ? 'page' : undefined}
        className={cn(
          sidebarItemVariants({ size }),
          active && currentBar,
          active && 'after:inset-x-2 after:bottom-0',
          className,
        )}
        onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
          onClick?.(event)
          if (mobile) setMobileOpen(false)
        }}
        {...props}
      />
    )
    return (
      <li>
        {tooltip && !mobile && !open ? (
          <Tooltip>
            <TooltipTrigger asChild>{item}</TooltipTrigger>
            <TooltipContent side="right">{tooltip}</TooltipContent>
          </Tooltip>
        ) : (
          item
        )}
      </li>
    )
  },
)
SidebarItem.displayName = 'SidebarItem'

/** Collapses the rail on desktop, opens the sheet on narrow screens. */
const SidebarTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<'button'>
>(
  (
    {
      className,
      onClick,
      children,
      'aria-label': label = 'Toggle sidebar',
      ...props
    },
    ref,
  ) => {
    const { open, mobile, mobileOpen, toggle } = useSidebar()
    return (
      <button
        ref={ref}
        type="button"
        aria-label={label}
        aria-expanded={mobile ? mobileOpen : open}
        className={cn(
          'inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground [&_svg]:size-4',
          controlTransition,
          focusRing,
          disabledState,
          className,
        )}
        onClick={(event) => {
          onClick?.(event)
          toggle()
        }}
        {...props}
      >
        {children ?? <PanelLeft aria-hidden />}
      </button>
    )
  },
)
SidebarTrigger.displayName = 'SidebarTrigger'

export {
  Sidebar,
  SidebarProvider,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupTrigger,
  SidebarGroupContent,
  SidebarMenu,
  SidebarItem,
  SidebarTrigger,
  sidebarItemVariants,
  useSidebar,
}
export type { SidebarItemProps, SidebarProviderProps }
