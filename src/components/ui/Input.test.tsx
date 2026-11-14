import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Input } from './Input'

describe('Input', () => {
  it('accepts user input', async () => {
    render(<Input aria-label="Name" />)
    const input = screen.getByRole('textbox', { name: 'Name' })
    await userEvent.type(input, 'hello')
    expect(input).toHaveValue('hello')
  })

  it('is reachable by Tab', async () => {
    render(<Input aria-label="Name" />)
    await userEvent.tab()
    expect(screen.getByRole('textbox')).toHaveFocus()
  })

  it('ignores typing and is skipped by Tab when disabled', async () => {
    render(<Input disabled aria-label="Name" />)
    await userEvent.tab()
    expect(screen.getByRole('textbox')).not.toHaveFocus()
    await userEvent.type(screen.getByRole('textbox'), 'x')
    expect(screen.getByRole('textbox')).toHaveValue('')
  })

  it('exposes the invalid state', () => {
    render(<Input aria-label="Email" aria-invalid />)
    expect(screen.getByRole('textbox')).toBeInvalid()
  })

  it('forwards its ref', () => {
    let node: HTMLInputElement | null = null
    render(
      <Input
        aria-label="Ref"
        ref={(el) => {
          node = el
        }}
      />,
    )
    expect(node).toBeInstanceOf(HTMLInputElement)
  })

  it('has no axe violations', async () => {
    const { container } = render(<Input aria-label="Name" />)
    await expectNoAxeViolations(container)
  })
})
