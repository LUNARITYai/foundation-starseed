/**
 * Shared interaction rules. Decided once here so every control looks and
 * behaves alike; components compose these with cn() instead of re-stating them.
 *
 * Control heights:  sm h-8 (32px) · default h-10 (40px) · lg h-12 (48px)
 * Control padding:  px-3 for fields, px-4 for buttons (px-3 / px-6 at sm / lg)
 * Radius:           rounded-md on controls, rounded-lg on surfaces
 * Motion:           colors change over `duration-fast` on the default easing
 * Cursor:           cursor-pointer on anything clickable (Tailwind 4 leaves
 *                   buttons on the default arrow), cursor-not-allowed when disabled
 */

/** Accent focus ring with an offset, for anything focusable. */
export const focusRing =
  'outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

/** Disabled treatment shared by every control. */
export const disabledState = 'disabled:cursor-not-allowed disabled:opacity-50'

/**
 * Disabled look for a control that stays focusable, marked `aria-disabled`.
 * The component ignores the click itself.
 */
export const ariaDisabledState =
  'aria-disabled:cursor-not-allowed aria-disabled:opacity-50'

/** Transition used for hover and state changes on controls. */
export const controlTransition = 'transition-colors duration-fast'

/** Text-entry surface shared by Input, Textarea and the Select trigger. */
export const fieldControl = [
  'w-full rounded-md border border-input bg-transparent px-3 text-sm',
  'placeholder:text-muted-foreground',
  'aria-[invalid=true]:border-destructive',
  controlTransition,
  focusRing,
  disabledState,
].join(' ')

/** A field that opens a popup: Select, Combobox and DatePicker. */
export const fieldTrigger = `flex h-10 cursor-pointer items-center gap-2 ${fieldControl}`

/**
 * Accent bar under the current location in navigation, like the active tab.
 * The component places it with an `after:bottom-*` class.
 */
export const currentBar =
  'after:absolute after:inset-x-0 after:h-0.5 after:bg-accent-strong'

/** Floating surface shared by dialog, popover-like menus and select content. */
export const floatingSurface =
  'border border-border bg-popover text-popover-foreground shadow-md'

/** Backdrop shared by Dialog and AlertDialog. */
export const dialogOverlay =
  'fixed inset-0 z-50 bg-overlay data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0'

/** Centered panel shared by Dialog and AlertDialog. */
export const dialogContent = `fixed left-1/2 top-1/2 z-50 grid w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 rounded-lg p-6 duration-normal data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 ${floatingSurface} shadow-lg`

/** Title text shared by Dialog and AlertDialog. */
export const dialogTitle = 'text-lg font-semibold leading-snug tracking-tight'

/** Description text shared by Dialog and AlertDialog. */
export const dialogDescription = 'text-sm text-muted-foreground'

/** Open / close animation for floating Radix content. */
export const floatingMotion =
  'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2'

/**
 * Under reduced motion, keeps a fade visible: the global rule in globals.css
 * cuts every animation short, which is meant to stop movement.
 */
export const reducedMotionFade =
  'motion-reduce:[animation-duration:var(--ds-motion-duration-normal)]!'

/**
 * Open / close animation for panels attached to a viewport edge. The component
 * adds the slide for its side under `motion-safe:`; reduced motion fades.
 */
export const sheetMotion = [
  'data-[state=open]:animate-in data-[state=closed]:animate-out',
  '[--tw-animation-duration:var(--ds-motion-duration-slow)]',
  'motion-reduce:data-[state=open]:fade-in-0 motion-reduce:data-[state=closed]:fade-out-0',
  reducedMotionFade,
].join(' ')

/** Layout of a row inside a menu or listbox, without its state styles. */
export const menuRow =
  'relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors duration-fast [&_svg]:size-4 [&_svg]:shrink-0'

/** Row inside a Radix menu or listbox. */
export const menuItem = `${menuRow} focus:bg-muted focus:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50`
