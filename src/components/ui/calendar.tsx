import {
  createContext,
  forwardRef,
  useContext,
  useImperativeHandle,
  useRef,
  type ComponentProps,
  type ForwardedRef,
  type RefObject,
} from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import {
  DayButton,
  DayPicker,
  Root,
  type ChevronProps,
  type DayButtonProps,
  type DayPickerProps,
} from 'react-day-picker'

import { formatDate } from '@/lib/date'
import { ariaDisabledState, controlTransition, focusRing } from '@/lib/styles'
import type { DistributiveOmit } from '@/lib/types'
import { cn } from '@/lib/utils'
import { buttonVariants } from './Button'

export type CalendarProps = DistributiveOmit<DayPickerProps, 'locale'> & {
  /** BCP 47 tag that drives month and day names. Default `en-US`. */
  locale?: string
}

const navButton = cn(
  buttonVariants({ variant: 'ghost', size: 'sm' }),
  'size-8 px-0',
  ariaDisabledState,
)

// Cells carry what spans days: the range band and the today dot.
const classNames: DayPickerProps['classNames'] = {
  root: 'w-fit text-sm text-foreground',
  months: 'flex flex-col gap-4 sm:flex-row',
  month: 'grid grid-cols-[2rem_1fr_2rem] content-start items-center gap-y-2',
  button_previous: cn(navButton, 'col-start-1 row-start-1'),
  month_caption:
    'col-start-2 row-start-1 flex justify-center text-center font-medium',
  button_next: cn(navButton, 'col-start-3 row-start-1'),
  month_grid:
    'col-span-3 border-separate border-spacing-x-0 border-spacing-y-1',
  weekday: 'size-9 text-xs font-normal text-muted-foreground',
  day: 'relative size-9 p-0 text-center',
  today:
    'after:pointer-events-none after:absolute after:bottom-1 after:left-1/2 after:z-20 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-accent',
  outside: 'text-muted-foreground',
  range_start: 'rounded-l-md bg-muted',
  range_middle: 'bg-muted',
  range_end: 'rounded-r-md bg-muted',
}

const CalendarRefContext = createContext<ForwardedRef<HTMLDivElement>>(null)

/** DayPicker takes no ref, so its root element picks one up from context. */
function CalendarRoot({ rootRef, ...props }: ComponentProps<typeof Root>) {
  const forwarded = useContext(CalendarRefContext)
  const own = useRef<HTMLDivElement>(null)
  // DayPicker passes a ref object of its own only when it animates.
  const node = (rootRef ?? own) as RefObject<HTMLDivElement>
  useImperativeHandle(forwarded, () => node.current!, [node])
  return <div {...props} ref={node} />
}

function CalendarChevron({ orientation }: ChevronProps) {
  const Icon = orientation === 'left' ? ChevronLeft : ChevronRight
  return <Icon className="size-4" aria-hidden />
}

/** A day inside a range stays on the muted band; any other selected day is ink. */
function CalendarDayButton({ className, ...props }: DayButtonProps) {
  const { selected, range_middle, disabled } = props.modifiers
  return (
    <DayButton
      {...props}
      className={cn(
        'relative inline-flex size-9 cursor-pointer items-center justify-center rounded-md hover:bg-muted focus-visible:z-10',
        controlTransition,
        focusRing,
        selected &&
          !range_middle &&
          'bg-primary text-primary-foreground hover:bg-primary/85',
        disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
    />
  )
}

const Calendar = forwardRef<HTMLDivElement, CalendarProps>((allProps, ref) => {
  const {
    locale = 'en-US',
    formatters,
    labels,
    classNames: overrides,
    components,
    ...props
  } = allProps
  const month = (date: Date) =>
    formatDate(date, locale, { month: 'long', year: 'numeric' })

  return (
    <CalendarRefContext.Provider value={ref}>
      <DayPicker
        weekStartsOn={1}
        // Arrows without a `nav`: two calendars would repeat that landmark.
        navLayout="around"
        lang={locale}
        classNames={{ ...classNames, ...overrides }}
        components={{
          Root: CalendarRoot,
          Chevron: CalendarChevron,
          DayButton: CalendarDayButton,
          ...components,
        }}
        formatters={{
          formatCaption: month,
          formatWeekdayName: (date) =>
            formatDate(date, locale, { weekday: 'short' }),
          formatDay: (date) =>
            new Intl.NumberFormat(locale).format(date.getDate()),
          ...formatters,
        }}
        labels={{
          labelGrid: month,
          labelWeekday: (date) => formatDate(date, locale, { weekday: 'long' }),
          // "Today" and "selected" stay English, as in react-day-picker.
          labelDayButton: (date, { today, selected }) =>
            [
              today && 'Today',
              formatDate(date, locale, { dateStyle: 'full' }),
              selected && 'selected',
            ]
              .filter(Boolean)
              .join(', '),
          ...labels,
        }}
        {...props}
      />
    </CalendarRefContext.Provider>
  )
})
Calendar.displayName = 'Calendar'

export { Calendar }
