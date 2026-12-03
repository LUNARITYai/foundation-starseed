import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Input } from './Input'
import { Label } from './label'

describe('Label', () => {
  it('names the control it points at', () => {
    render(
      <>
        <Label htmlFor="name">Name</Label>
        <Input id="name" />
      </>,
    )
    expect(screen.getByRole('textbox', { name: 'Name' })).toBeInTheDocument()
  })

  it('focuses its control when clicked', async () => {
    render(
      <>
        <Label htmlFor="name">Name</Label>
        <Input id="name" />
      </>,
    )
    await userEvent.click(screen.getByText('Name'))
    expect(screen.getByRole('textbox')).toHaveFocus()
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <>
        <Label htmlFor="name">Name</Label>
        <Input id="name" />
      </>,
    )
    await expectNoAxeViolations(container)
  })
})
