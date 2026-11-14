import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Button } from './Button'

describe('Button', () => {
  it('has the accessible name of its content', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Click</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledOnce()
  })

  it('is operable with Enter and Space', async () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Press</Button>)
    await userEvent.tab()
    expect(screen.getByRole('button')).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    expect(handleClick).toHaveBeenCalledTimes(2)
  })

  it('does not fire clicks when disabled', async () => {
    const handleClick = vi.fn()
    render(
      <Button disabled onClick={handleClick}>
        Disabled
      </Button>,
    )
    expect(screen.getByRole('button')).toBeDisabled()
    await userEvent.click(screen.getByRole('button'))
    expect(handleClick).not.toHaveBeenCalled()
  })

  describe('loading', () => {
    it('is busy and disabled, and keeps its accessible name', () => {
      render(<Button loading>Save</Button>)
      const button = screen.getByRole('button', { name: 'Save' })
      expect(button).toHaveAttribute('aria-busy', 'true')
      expect(button).toBeDisabled()
    })

    it('does not fire clicks', async () => {
      const handleClick = vi.fn()
      render(
        <Button loading onClick={handleClick}>
          Save
        </Button>,
      )
      await userEvent.click(screen.getByRole('button'))
      await userEvent.keyboard('{Enter}')
      expect(handleClick).not.toHaveBeenCalled()
    })

    it('is not marked busy when idle', () => {
      render(<Button>Save</Button>)
      expect(screen.getByRole('button')).not.toHaveAttribute('aria-busy')
    })
  })

  it('renders as child element when asChild is true', () => {
    render(
      <Button asChild>
        <a href="#next">Link button</a>
      </Button>,
    )
    expect(screen.getByRole('link', { name: 'Link button' })).toHaveAttribute(
      'href',
      '#next',
    )
  })

  it('forwards its ref', () => {
    let node: HTMLButtonElement | null = null
    render(
      <Button
        ref={(el) => {
          node = el
        }}
      >
        Ref
      </Button>,
    )
    expect(node).toBeInstanceOf(HTMLButtonElement)
  })

  it('has no axe violations in any variant, loading or disabled', async () => {
    const { container } = render(
      <div>
        {(
          [
            'default',
            'accent',
            'secondary',
            'outline',
            'ghost',
            'destructive',
            'link',
          ] as const
        ).map((variant) => (
          <Button key={variant} variant={variant}>
            {variant}
          </Button>
        ))}
        <Button loading>Saving</Button>
        <Button disabled>Off</Button>
        <Button size="icon" aria-label="Add" />
      </div>,
    )
    await expectNoAxeViolations(container)
  })
})
