import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Kbd } from './Kbd'

describe('Kbd', () => {
  it('renders a kbd element with its text', () => {
    render(<Kbd>⌘K</Kbd>)
    expect(screen.getByText('⌘K').tagName).toBe('KBD')
  })

  it('merges a custom class', () => {
    render(<Kbd className="ml-2">Esc</Kbd>)
    expect(screen.getByText('Esc')).toHaveClass('ml-2')
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <p>
        Press <Kbd>Esc</Kbd> to close.
      </p>,
    )
    await expectNoAxeViolations(container)
  })
})
