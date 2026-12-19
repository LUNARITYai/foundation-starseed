import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Calendar } from './calendar'

const DECEMBER = new Date(2026, 11, 1)

const weekdayNames = () =>
  screen
    .getAllByRole('columnheader', { hidden: true })
    .map((header) => header.textContent)

describe('Calendar', () => {
  it('shows a month grid with the week starting on Monday', () => {
    render(<Calendar defaultMonth={DECEMBER} />)
    expect(
      screen.getByRole('grid', { name: 'December 2026' }),
    ).toBeInTheDocument()
    expect(weekdayNames()).toEqual([
      'Mon',
      'Tue',
      'Wed',
      'Thu',
      'Fri',
      'Sat',
      'Sun',
    ])
  })

  it('names months and days in the given locale, still starting on Monday', () => {
    render(
      <Calendar
        mode="single"
        defaultMonth={DECEMBER}
        today={DECEMBER}
        locale="pl-PL"
      />,
    )
    expect(
      screen.getByRole('grid', { name: 'grudzień 2026' }),
    ).toBeInTheDocument()
    expect(weekdayNames()).toEqual([
      'pon.',
      'wt.',
      'śr.',
      'czw.',
      'pt.',
      'sob.',
      'niedz.',
    ])
    expect(
      screen.getByRole('button', { name: 'poniedziałek, 14 grudnia 2026' }),
    ).toHaveTextContent('14')
  })

  it('moves by day with arrows, by month with Page keys, and picks with Enter', async () => {
    const user = userEvent.setup()
    render(<Calendar mode="single" defaultMonth={DECEMBER} today={DECEMBER} />)
    const day = (name: RegExp) => screen.getByRole('button', { name })

    await user.click(day(/December 14, 2026/))
    await user.keyboard('{ArrowRight}')
    expect(day(/December 15, 2026/)).toHaveFocus()
    await user.keyboard('{ArrowDown}')
    expect(day(/December 22, 2026/)).toHaveFocus()
    await user.keyboard('{PageDown}')
    expect(day(/January 22, 2027/)).toHaveFocus()
    await user.keyboard('{PageUp}{PageUp}')
    expect(day(/November 22, 2026/)).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(day(/November 22, 2026, selected/)).toHaveFocus()
  })

  it('changes month with the previous and next buttons', async () => {
    const user = userEvent.setup()
    render(<Calendar defaultMonth={DECEMBER} />)
    await user.click(screen.getByRole('button', { name: /next month/i }))
    expect(
      screen.getByRole('grid', { name: 'January 2027' }),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /previous month/i }))
    expect(
      screen.getByRole('grid', { name: 'December 2026' }),
    ).toBeInTheDocument()
  })

  it('keeps the English names without labels', () => {
    render(
      <Calendar
        defaultMonth={DECEMBER}
        selected={new Date(2026, 11, 14)}
        mode="single"
      />,
    )
    expect(
      screen.getByRole('button', { name: 'Go to the Previous Month' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Go to the Next Month' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', {
        name: 'Monday, December 14, 2026, selected',
      }),
    ).toBeInTheDocument()
  })

  it('takes translated labels, keeping the defaults for those left out', () => {
    render(
      <Calendar
        defaultMonth={DECEMBER}
        mode="single"
        selected={new Date(2026, 11, 14)}
        labels={{ selected: 'wybrany', previousMonth: 'Poprzedni miesiąc' }}
      />,
    )
    expect(
      screen.getByRole('button', { name: 'Poprzedni miesiąc' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Go to the Next Month' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', {
        name: 'Monday, December 14, 2026, wybrany',
      }),
    ).toBeInTheDocument()
  })

  it('translates the label of today', () => {
    const today = new Date()
    render(
      <Calendar
        mode="single"
        defaultMonth={today}
        labels={{ today: 'Dziś' }}
      />,
    )
    expect(screen.getByRole('button', { name: /^Dziś, / })).toBeInTheDocument()
  })

  it("lets react-day-picker's label functions win over the built-in ones", () => {
    render(
      <Calendar
        defaultMonth={DECEMBER}
        mode="single"
        labels={{
          nextMonth: 'Dalej',
          labelNext: () => 'Custom next',
          labelDayButton: (date) => `Day ${date.getDate()}`,
        }}
      />,
    )
    expect(
      screen.getByRole('button', { name: 'Custom next' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Day 14' })).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Go to the Previous Month' }),
    ).toBeInTheDocument()
  })

  it('forwards its ref to the root element', () => {
    const ref = createRef<HTMLDivElement>()
    const { container } = render(<Calendar ref={ref} />)
    expect(ref.current).toBe(container.firstChild)
  })

  it('has no axe violations, also with a selected range', async () => {
    const { container } = render(
      <Calendar
        mode="range"
        defaultMonth={DECEMBER}
        selected={{
          from: new Date(2026, 11, 8),
          to: new Date(2026, 11, 11),
        }}
      />,
    )
    await expectNoAxeViolations(container)
  })
})
