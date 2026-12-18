import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { DatePicker } from './DatePicker'
import { Field } from './Field'

const DEC_14 = new Date(2026, 11, 14)

const trigger = () => screen.getByRole('combobox', { name: 'Due date' })
const day = (name: RegExp) => screen.getByRole('button', { name })

describe('DatePicker', () => {
  it('sets the picked day and closes the popover', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <DatePicker
        aria-label="Due date"
        defaultValue={DEC_14}
        onValueChange={onValueChange}
      />,
    )
    expect(trigger()).toHaveTextContent('Dec 14, 2026')
    expect(trigger()).toHaveAttribute('aria-expanded', 'false')

    await user.click(trigger())
    expect(screen.getByRole('dialog', { name: 'Choose date' })).toBeVisible()
    expect(day(/December 14, 2026/)).toHaveFocus()
    await user.click(day(/December 18, 2026/))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger()).toHaveTextContent('Dec 18, 2026')
    expect(trigger()).toHaveFocus()
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(
      new Date(2026, 11, 18),
    )
  })

  it('follows the value prop, including when it is cleared', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const picker = (value: Date | undefined) => (
      <DatePicker
        aria-label="Due date"
        value={value}
        onValueChange={onValueChange}
      />
    )
    const { rerender } = render(picker(undefined))
    expect(trigger()).toHaveTextContent('Pick a date')

    rerender(picker(DEC_14))
    expect(trigger()).toHaveTextContent('Dec 14, 2026')
    await user.click(trigger())
    await user.click(day(/December 18, 2026/))
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(
      new Date(2026, 11, 18),
    )
    expect(trigger()).toHaveTextContent('Dec 14, 2026')

    rerender(picker(undefined))
    expect(trigger()).toHaveTextContent('Pick a date')
  })

  it('clears the value when the selected day is picked again', async () => {
    const user = userEvent.setup()
    render(<DatePicker aria-label="Due date" defaultValue={DEC_14} />)
    await user.click(trigger())
    await user.keyboard('{Enter}')
    expect(trigger()).toHaveTextContent('Pick a date')
    expect(trigger()).toHaveFocus()
  })

  it('takes two picks to set a range, keeping the popover open', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <DatePicker
        mode="range"
        aria-label="Due date"
        defaultValue={{
          from: new Date(2026, 11, 1),
          to: new Date(2026, 11, 3),
        }}
        onValueChange={onValueChange}
      />,
    )
    expect(trigger()).toHaveTextContent(/Dec 1\s–\s3, 2026/)
    await user.click(trigger())
    expect(
      screen.getByRole('dialog', { name: 'Choose date range' }),
    ).toBeVisible()

    // A pick on a full range starts a new one.
    await user.click(day(/December 8, 2026/))
    expect(onValueChange).toHaveBeenLastCalledWith({
      from: new Date(2026, 11, 8),
      to: undefined,
    })
    expect(trigger()).toHaveTextContent('Dec 8, 2026 – …')

    await user.click(day(/December 11, 2026/))
    expect(onValueChange).toHaveBeenLastCalledWith({
      from: new Date(2026, 11, 8),
      to: new Date(2026, 11, 11),
    })
    expect(trigger()).toHaveTextContent(/Dec 8\s–\s11, 2026/)
    expect(screen.getByRole('dialog')).toBeVisible()
    for (const date of [8, 9, 10, 11]) {
      expect(day(new RegExp(`December ${date}, 2026, selected`))).toBeVisible()
    }
  })

  it('starts an empty range with one pick', async () => {
    const user = userEvent.setup()
    render(<DatePicker mode="range" aria-label="Due date" />)
    expect(trigger()).toHaveTextContent('Pick a date range')
    await user.click(trigger())
    await user.keyboard('{Enter}')
    expect(trigger()).toHaveTextContent(/– …$/)
  })

  it('works from the keyboard and leaves the value alone on Escape', async () => {
    const user = userEvent.setup()
    render(<DatePicker aria-label="Due date" defaultValue={DEC_14} />)
    await user.tab()
    await user.keyboard('{Enter}')
    await user.keyboard('{ArrowDown}{ArrowRight}{Enter}')
    expect(trigger()).toHaveTextContent('Dec 22, 2026')
    expect(trigger()).toHaveFocus()

    await user.keyboard('{Enter}{PageDown}{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger()).toHaveTextContent('Dec 22, 2026')
    expect(trigger()).toHaveFocus()
  })

  it('writes the value and the calendar names in the given locale', async () => {
    const user = userEvent.setup()
    render(
      <DatePicker aria-label="Due date" locale="pl-PL" defaultValue={DEC_14} />,
    )
    expect(trigger()).toHaveTextContent('14 gru 2026')
    await user.click(trigger())
    expect(
      screen.getByRole('grid', { name: 'grudzień 2026' }),
    ).toBeInTheDocument()
    expect(
      screen.getAllByRole('columnheader', { hidden: true })[0],
    ).toHaveTextContent('pon.')
  })

  it('does not open when disabled', async () => {
    const user = userEvent.setup()
    render(<DatePicker aria-label="Due date" disabled />)
    await user.click(trigger())
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger()).toBeDisabled()
  })

  it('takes its name, description and error from Field', async () => {
    const { container } = render(
      <Field
        label="Due date"
        hint="Working days only."
        error="Choose a date."
        required
      >
        <DatePicker />
      </Field>,
    )
    expect(trigger()).toBeInvalid()
    expect(trigger()).toBeRequired()
    expect(trigger()).toHaveAccessibleDescription(
      'Working days only. Choose a date.',
    )
    await expectNoAxeViolations(container)
  })

  it.each(['single', 'range'] as const)(
    'has no axe violations when open in %s mode',
    async (mode) => {
      const user = userEvent.setup()
      const { baseElement } = render(
        <main>
          <Field label="Due date" error="Choose a date.">
            <DatePicker mode={mode as 'range'} />
          </Field>
        </main>,
      )
      await user.click(screen.getByLabelText('Due date'))
      expect(screen.getByRole('dialog')).toBeVisible()
      await expectNoAxeViolations(baseElement)
    },
  )

  it('translates the dialog name and passes labels on to its calendar', async () => {
    const user = userEvent.setup()
    render(
      <DatePicker
        aria-label="Termin"
        defaultValue={DEC_14}
        labels={{ chooseDate: 'Wybierz datę', nextMonth: 'Następny miesiąc' }}
      />,
    )
    await user.click(screen.getByRole('combobox', { name: 'Termin' }))
    expect(screen.getByRole('dialog', { name: 'Wybierz datę' })).toBeVisible()
    expect(
      screen.getByRole('button', { name: 'Następny miesiąc' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Go to the Previous Month' }),
    ).toBeInTheDocument()
  })

  it('translates the name of the range dialog', async () => {
    const user = userEvent.setup()
    render(
      <DatePicker
        mode="range"
        aria-label="Okres"
        labels={{ chooseDateRange: 'Wybierz okres' }}
      />,
    )
    await user.click(screen.getByRole('combobox', { name: 'Okres' }))
    expect(screen.getByRole('dialog', { name: 'Wybierz okres' })).toBeVisible()
  })
})
