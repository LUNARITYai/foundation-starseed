import { forwardRef, useState, type ButtonHTMLAttributes } from 'react'
import { Calendar as CalendarIcon } from 'lucide-react'
import type { DateRange } from 'react-day-picker'

import { useControllableValue } from '@/hooks/useControllableValue'
import { formatDate, formatDateRange } from '@/lib/date'
import { fieldTrigger } from '@/lib/styles'
import { cn } from '@/lib/utils'
import { Calendar, type CalendarLabels } from '../ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'

export interface DatePickerLabels extends CalendarLabels {
  /** Name of the dialog in `single` mode. Default `Choose date`. */
  chooseDate: string
  /** Name of the dialog in `range` mode. Default `Choose date range`. */
  chooseDateRange: string
}

interface DatePickerBaseProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'defaultValue' | 'onChange' | 'children'
> {
  /** BCP 47 tag for the shown date and the calendar's names. Default `en-US`. */
  locale?: string
  /** Shown while there is no value. */
  placeholder?: string
  /** Translations of the screen reader text, merged over the English defaults. */
  labels?: Partial<DatePickerLabels>
}

interface ValueProps<T> {
  /** Controls the picker; `undefined` means no date. */
  value?: T
  defaultValue?: T
  onValueChange?: (value: T | undefined) => void
}

export type DatePickerProps = DatePickerBaseProps &
  (
    | ({ mode?: 'single' } & ValueProps<Date>)
    | ({ mode: 'range' } & ValueProps<DateRange>)
  )

const defaultLabels = {
  chooseDate: 'Choose date',
  chooseDateRange: 'Choose date range',
}

const medium = { dateStyle: 'medium' } as const

function formatValue(value: Date | DateRange | undefined, locale: string) {
  if (!value) return undefined
  if (value instanceof Date) return formatDate(value, locale, medium)
  const { from, to } = value
  if (!from) return undefined
  if (!to) return `${formatDate(from, locale, medium)} – …`
  return formatDateRange(from, to, locale, medium)
}

const DatePicker = forwardRef<HTMLButtonElement, DatePickerProps>(
  (props, ref) => {
    const {
      mode = 'single',
      value: controlled,
      defaultValue,
      onValueChange,
      locale = 'en-US',
      labels: labelOverrides,
      placeholder = mode === 'range' ? 'Pick a date range' : 'Pick a date',
      className,
      ...buttonProps
    } = props
    const [open, setOpen] = useState(false)
    const [value, setUncontrolled] = useControllableValue<Date | DateRange>(
      'value' in props,
      controlled,
      defaultValue,
    )
    const text = formatValue(value, locale)

    const change = (next: Date | DateRange | undefined) => {
      setUncontrolled(next)
      // The props union ties each mode to its value type.
      ;(onValueChange as ValueProps<Date | DateRange>['onValueChange'])?.(next)
    }

    const { chooseDate, chooseDateRange, ...calendarLabels } = {
      ...defaultLabels,
      ...labelOverrides,
    }
    const calendar = { autoFocus: true, locale, labels: calendarLabels }

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          ref={ref}
          // A combobox takes its name from the label and its value from the
          // content, and may carry aria-invalid and aria-required.
          role="combobox"
          className={cn(
            fieldTrigger,
            'text-left',
            !text && 'text-muted-foreground',
            className,
          )}
          {...buttonProps}
        >
          <CalendarIcon
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden
          />
          <span className="truncate">{text ?? placeholder}</span>
        </PopoverTrigger>
        <PopoverContent
          className="w-auto p-3"
          aria-label={mode === 'range' ? chooseDateRange : chooseDate}
        >
          {mode === 'range' ? (
            <Calendar
              {...calendar}
              mode="range"
              resetOnSelect
              selected={value as DateRange | undefined}
              defaultMonth={(value as DateRange | undefined)?.from}
              onSelect={change}
            />
          ) : (
            <Calendar
              {...calendar}
              mode="single"
              selected={value as Date | undefined}
              defaultMonth={value as Date | undefined}
              onSelect={(next) => {
                change(next)
                setOpen(false)
              }}
            />
          )}
        </PopoverContent>
      </Popover>
    )
  },
)
DatePicker.displayName = 'DatePicker'

export { DatePicker }
