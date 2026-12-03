import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Textarea } from './textarea'

describe('Textarea', () => {
  it('accepts multi-line input', async () => {
    render(<Textarea aria-label="Message" />)
    const field = screen.getByRole('textbox', { name: 'Message' })
    await userEvent.type(field, 'one{Enter}two')
    expect(field).toHaveValue('one\ntwo')
  })

  it('is skipped by Tab when disabled', async () => {
    render(<Textarea aria-label="Message" disabled />)
    await userEvent.tab()
    expect(screen.getByRole('textbox')).not.toHaveFocus()
  })

  it('exposes the invalid state', () => {
    render(<Textarea aria-label="Message" aria-invalid />)
    expect(screen.getByRole('textbox')).toBeInvalid()
  })

  it('has no axe violations', async () => {
    const { container } = render(<Textarea aria-label="Message" />)
    await expectNoAxeViolations(container)
  })
})
