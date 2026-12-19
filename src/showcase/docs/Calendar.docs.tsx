import { Calendar } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Calendar',
  source: 'ui/calendar.tsx',
  group: 'Forms',
  summary:
    'A month shown inline, for picking a day or a range without a popover. Built on react-day-picker; the week starts on Monday and `locale` sets month and day names, and `labels` translates the remaining screen reader text ("Today", "selected" and the month arrows).',
  a11y: 'A grid: arrow keys move between days, Page Up and Page Down between months, Home and End to the ends of the week, Enter picks.',
  examples: [
    {
      title: 'One day',
      render: () => <Calendar mode="single" />,
    },
    {
      title: 'A range, in Polish',
      render: () => (
        <Calendar
          mode="range"
          locale="pl-PL"
          labels={{
            today: 'Dzisiaj',
            selected: 'wybrano',
            previousMonth: 'Poprzedni miesiąc',
            nextMonth: 'Następny miesiąc',
          }}
          defaultMonth={new Date(2026, 11, 1)}
          selected={{
            from: new Date(2026, 11, 8),
            to: new Date(2026, 11, 17),
          }}
        />
      ),
    },
  ],
})
