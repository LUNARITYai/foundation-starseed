import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Label } from './label'
import { RadioGroup, RadioGroupItem } from './radio-group'

const Example = (props: React.ComponentProps<typeof RadioGroup>) => (
  <RadioGroup aria-label="Plan" {...props}>
    {['free', 'pro', 'team'].map((value) => (
      <div key={value} className="flex items-center gap-2">
        <RadioGroupItem value={value} id={`plan-${value}`} />
        <Label htmlFor={`plan-${value}`}>{value}</Label>
      </div>
    ))}
  </RadioGroup>
)

describe('RadioGroup', () => {
  it('exposes a radiogroup of named radios', () => {
    render(<Example defaultValue="pro" />)
    expect(screen.getByRole('radiogroup', { name: 'Plan' })).toBeInTheDocument()
    expect(screen.getAllByRole('radio')).toHaveLength(3)
    expect(screen.getByRole('radio', { name: 'pro' })).toBeChecked()
  })

  it('selects on click and reports the value', async () => {
    const onValueChange = vi.fn()
    render(<Example onValueChange={onValueChange} />)
    await userEvent.click(screen.getByText('team'))
    expect(onValueChange).toHaveBeenCalledWith('team')
    expect(screen.getByRole('radio', { name: 'team' })).toBeChecked()
  })

  it('moves the selection with the arrow keys', async () => {
    render(<Example defaultValue="free" />)
    await userEvent.tab()
    expect(screen.getByRole('radio', { name: 'free' })).toHaveFocus()
    // Radix moves focus on a timeout and only checks the item while the arrow
    // key is still held, so hold it until focus has moved.
    await userEvent.keyboard('{ArrowDown>}')
    await waitFor(() =>
      expect(screen.getByRole('radio', { name: 'pro' })).toHaveFocus(),
    )
    await userEvent.keyboard('{/ArrowDown}')
    expect(screen.getByRole('radio', { name: 'pro' })).toBeChecked()
  })

  it('does not select a disabled group', async () => {
    const onValueChange = vi.fn()
    render(<Example disabled onValueChange={onValueChange} />)
    await userEvent.click(screen.getByText('pro'))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('has no axe violations', async () => {
    const { container } = render(<Example defaultValue="free" />)
    await expectNoAxeViolations(container)
  })
})
