import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Popover, PopoverContent, PopoverTrigger } from './popover'

const Example = () => (
  <Popover>
    <PopoverTrigger>Open details</PopoverTrigger>
    <PopoverContent aria-label="Details">Some details</PopoverContent>
  </Popover>
)

describe('Popover', () => {
  it('is closed initially and the trigger reports it', () => {
    render(<Example />)
    expect(screen.queryByText('Some details')).not.toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Open details' }),
    ).toHaveAttribute('aria-expanded', 'false')
  })

  it('opens on click', async () => {
    render(<Example />)
    await userEvent.click(screen.getByRole('button', { name: 'Open details' }))
    expect(screen.getByText('Some details')).toBeVisible()
  })

  it('closes on Escape and returns focus to the trigger', async () => {
    render(<Example />)
    const trigger = screen.getByRole('button', { name: 'Open details' })
    await userEvent.click(trigger)
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByText('Some details')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('has no axe violations when open', async () => {
    const { baseElement } = render(
      <Popover defaultOpen>
        <PopoverTrigger>Open details</PopoverTrigger>
        <PopoverContent aria-label="Details">Some details</PopoverContent>
      </Popover>,
    )
    await expectNoAxeViolations(baseElement)
  })
})
