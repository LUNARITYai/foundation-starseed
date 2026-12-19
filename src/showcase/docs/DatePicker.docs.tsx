import { DatePicker, Field } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'DatePicker',
  source: 'form/DatePicker.tsx',
  group: 'Forms',
  summary:
    'Enter a date or a from–to period with a calendar in a popover. Use `mode="range"` for periods and `locale` to match the language of the product. There is no time selection. Pass `labels` to translate the screen reader text ("Choose date", "Choose date range", "Today", "selected" and the month arrows); labels left out stay in English.',
  a11y: 'The trigger is a combobox named by Field, a Label or aria-label. It opens a dialog with a calendar grid: arrows move between days, Page Up and Page Down between months, Enter picks, Escape closes.',
  examples: [
    {
      title: 'One day',
      layout: 'stack',
      render: () => (
        <Field label="Due date">
          <DatePicker />
        </Field>
      ),
    },
    {
      title: 'A range',
      layout: 'stack',
      render: () => (
        <Field label="Period">
          <DatePicker
            mode="range"
            defaultValue={{
              from: new Date(2026, 11, 8),
              to: new Date(2026, 11, 17),
            }}
          />
        </Field>
      ),
    },
    {
      title: 'Another locale',
      layout: 'stack',
      render: () => (
        <Field label="Termin">
          <DatePicker
            locale="pl-PL"
            placeholder="Wybierz datę"
            labels={{
              chooseDate: 'Wybierz datę',
              today: 'Dzisiaj',
              selected: 'wybrano',
              previousMonth: 'Poprzedni miesiąc',
              nextMonth: 'Następny miesiąc',
            }}
          />
        </Field>
      ),
    },
    {
      title: 'With an error',
      layout: 'stack',
      render: () => (
        <Field label="Start date" error="Choose a start date.">
          <DatePicker />
        </Field>
      ),
    },
  ],
})
