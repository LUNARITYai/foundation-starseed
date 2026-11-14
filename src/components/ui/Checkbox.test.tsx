import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Checkbox } from './checkbox'
import { Label } from './label'

describe('Checkbox', () => {
  it('is unchecked by default and can start checked', () => {
    const { unmount } = render(<Checkbox aria-label="Option" />)
    expect(screen.getByRole('checkbox')).not.toBeChecked()
    unmount()
    render(<Checkbox aria-label="Option" defaultChecked />)
    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('calls onCheckedChange when clicked', async () => {
    const handleChange = vi.fn()
    render(<Checkbox aria-label="Option" onCheckedChange={handleChange} />)
    await userEvent.click(screen.getByRole('checkbox'))
    expect(handleChange).toHaveBeenCalledWith(true)
  })

  it('toggles with Space and is reachable by Tab', async () => {
    render(<Checkbox aria-label="Option" />)
    await userEvent.tab()
    expect(screen.getByRole('checkbox')).toHaveFocus()
    await userEvent.keyboard(' ')
    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('toggles when its label is clicked', async () => {
    render(
      <>
        <Checkbox id="terms" />
        <Label htmlFor="terms">Accept terms</Label>
      </>,
    )
    await userEvent.click(screen.getByText('Accept terms'))
    expect(screen.getByRole('checkbox', { name: 'Accept terms' })).toBeChecked()
  })

  it('reports the indeterminate state', () => {
    render(<Checkbox aria-label="Some" checked="indeterminate" />)
    expect(screen.getByRole('checkbox')).toBePartiallyChecked()
  })

  it('does not toggle when disabled', async () => {
    const handleChange = vi.fn()
    render(
      <Checkbox aria-label="Option" disabled onCheckedChange={handleChange} />,
    )
    await userEvent.click(screen.getByRole('checkbox'))
    expect(handleChange).not.toHaveBeenCalled()
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <>
        <Checkbox aria-label="One" />
        <Checkbox aria-label="Two" defaultChecked />
        <Checkbox aria-label="Three" checked="indeterminate" />
      </>,
    )
    await expectNoAxeViolations(container)
  })
})
