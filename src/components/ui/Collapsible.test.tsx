import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './collapsible'

const Example = (props: React.ComponentProps<typeof Collapsible>) => (
  <Collapsible {...props}>
    <CollapsibleTrigger>Show advanced settings</CollapsibleTrigger>
    <CollapsibleContent>Advanced region</CollapsibleContent>
  </Collapsible>
)

const trigger = () =>
  screen.getByRole('button', { name: 'Show advanced settings' })

describe('Collapsible', () => {
  it('starts closed with aria-expanded false', () => {
    render(<Example />)
    expect(trigger()).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('Advanced region')).not.toBeInTheDocument()
  })

  it('toggles with click, Enter and Space', async () => {
    const user = userEvent.setup()
    render(<Example />)
    await user.click(trigger())
    expect(trigger()).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Advanced region')).toBeVisible()
    const region = screen.getByText('Advanced region')
    expect(trigger()).toHaveAttribute('aria-controls', region.id)
    trigger().focus()
    await user.keyboard('{Enter}')
    expect(trigger()).toHaveAttribute('aria-expanded', 'false')
    await user.keyboard(' ')
    expect(trigger()).toHaveAttribute('aria-expanded', 'true')
  })

  it('is open from the start with defaultOpen', () => {
    render(<Example defaultOpen />)
    expect(screen.getByText('Advanced region')).toBeVisible()
  })

  it('works controlled', async () => {
    const onOpenChange = vi.fn()
    const Controlled = () => {
      const [open, setOpen] = useState(false)
      return (
        <Example
          open={open}
          onOpenChange={(next) => {
            onOpenChange(next)
            setOpen(next)
          }}
        />
      )
    }
    render(<Controlled />)
    await userEvent.click(trigger())
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(screen.getByText('Advanced region')).toBeVisible()
  })

  it('has pointer cursor, and not-allowed when disabled', () => {
    const { rerender } = render(<Example />)
    expect(trigger()).toHaveClass('cursor-pointer')
    rerender(<Example disabled />)
    expect(trigger()).toBeDisabled()
    expect(trigger()).toHaveClass('disabled:cursor-not-allowed')
  })

  it('animates the region only when motion is allowed', () => {
    render(<Example defaultOpen />)
    expect(screen.getByText('Advanced region')).toHaveClass(
      'motion-safe:data-[state=open]:animate-collapsible-down',
    )
  })

  it('has no axe violations', async () => {
    const { container } = render(<Example defaultOpen />)
    await expectNoAxeViolations(container)
  })
})
