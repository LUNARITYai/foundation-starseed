import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Label } from './label'
import { Switch } from './switch'

describe('Switch', () => {
  it('exposes role switch with its checked state', () => {
    const { unmount } = render(<Switch aria-label="Notifications" />)
    expect(
      screen.getByRole('switch', { name: 'Notifications' }),
    ).not.toBeChecked()
    unmount()
    render(<Switch aria-label="Notifications" defaultChecked />)
    expect(screen.getByRole('switch')).toBeChecked()
  })

  it('is reachable by Tab and toggles with Space', async () => {
    const handleChange = vi.fn()
    render(<Switch aria-label="Notifications" onCheckedChange={handleChange} />)
    await userEvent.tab()
    expect(screen.getByRole('switch')).toHaveFocus()
    await userEvent.keyboard(' ')
    expect(handleChange).toHaveBeenLastCalledWith(true)
    await userEvent.keyboard(' ')
    expect(handleChange).toHaveBeenLastCalledWith(false)
  })

  it('toggles when its label is clicked', async () => {
    render(
      <>
        <Switch id="public" />
        <Label htmlFor="public">Public profile</Label>
      </>,
    )
    await userEvent.click(screen.getByText('Public profile'))
    expect(screen.getByRole('switch', { name: 'Public profile' })).toBeChecked()
  })

  it('does not toggle when disabled', async () => {
    const handleChange = vi.fn()
    render(
      <Switch
        aria-label="Notifications"
        disabled
        onCheckedChange={handleChange}
      />,
    )
    await userEvent.click(screen.getByRole('switch'))
    expect(handleChange).not.toHaveBeenCalled()
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <>
        <Switch aria-label="Off" />
        <Switch aria-label="On" defaultChecked />
      </>,
    )
    await expectNoAxeViolations(container)
  })
})
