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

/** Screen reader text that `locale` does not translate. */
export interface CalendarLabels {
  /** Prefix of today's day button. Default `Today`. */
  today: string
  /** Suffix of a selected day button. Default `selected`. */
  selected: string
  /** Name of the previous month button. Default `Go to the Previous Month`. */
  previousMonth: string
  /** Name of the next month button. Default `Go to the Next Month`. */
  nextMonth: string
}

const defaultLabels: CalendarLabels = {
  today: 'Today',
  selected: 'selected',
  previousMonth: 'Go to the Previous Month',
  nextMonth: 'Go to the Next Month',
}

export type CalendarProps = DistributiveOmit<
  DayPickerProps,
  'locale' | 'labels'
> & {
  /** BCP 47 tag that drives month and day names. Default `en-US`. */
  locale?: string
  /**
   * Translations of the screen reader text, merged over the English defaults.
   * react-day-picker's own label functions (`labelGrid`, `labelDayButton`...)
   * are accepted too and win over the built-in ones.
   */
  labels?: Partial<CalendarLabels> & Partial<DayPickerProps['labels']>
}

const navButton = cn(
  buttonVariants({ variant: 'ghost', size: 'sm' }),
  'size-8 px-0',
  ariaDisabledState,
)

// Cells carry what spans days: the range band.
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
  today: '',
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

/**
 * A day inside a range stays on the muted band; any other selected day is ink.
 * Today's number is accent-strong (underlined in accent on the range band)
 * unless the day is ink.
 */
function CalendarDayButton({ className, ...props }: DayButtonProps) {
  const { selected, range_middle, disabled, today } = props.modifiers
  const ink = selected && !range_middle
  return (
    <DayButton
      {...props}
      className={cn(
        'relative inline-flex size-9 cursor-pointer items-center justify-center rounded-md hover:bg-muted focus-visible:z-10',
        controlTransition,
        focusRing,
        ink && 'bg-primary text-primary-foreground hover:bg-primary/85',
        today && !ink && !range_middle && 'font-medium text-accent-strong',
        // accent-strong text falls under 4.5:1 on the muted band, so mark it instead.
        today &&
          range_middle &&
          'font-medium underline decoration-accent-strong decoration-2 underline-offset-4',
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
    labels: labelProps,
    classNames: overrides,
    components,
    ...props
  } = allProps
  const {
    today: todayLabel,
    selected: selectedLabel,
    previousMonth,
    nextMonth,
    ...labelFunctions
  } = { ...defaultLabels, ...labelProps }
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
          labelDayButton: (date, { today, selected }) =>
            [
              today && todayLabel,
              formatDate(date, locale, { dateStyle: 'full' }),
              selected && selectedLabel,
            ]
              .filter(Boolean)
              .join(', '),
          labelPrevious: () => previousMonth,
          labelNext: () => nextMonth,
          ...labelFunctions,
        }}
        {...props}
      />
    </CalendarRefContext.Provider>
  )
})
Calendar.displayName = 'Calendar'

export { Calendar }
