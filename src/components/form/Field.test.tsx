import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Checkbox } from '../ui/checkbox'
import { Input } from '../ui/Input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { Field } from './Field'

describe('Field', () => {
  it('labels the control', () => {
    render(
      <Field label="Email">
        <Input />
      </Field>,
    )
    expect(screen.getByLabelText('Email')).toBe(screen.getByRole('textbox'))
  })

  it('points aria-describedby at the hint', () => {
    render(
      <Field label="Email" hint="Used for receipts.">
        <Input />
      </Field>,
    )
    expect(screen.getByRole('textbox')).toHaveAccessibleDescription(
      'Used for receipts.',
    )
    expect(screen.getByRole('textbox')).toBeValid()
  })

  it('marks the control invalid and describes it by hint and error', () => {
    render(
      <Field
        label="Email"
        hint="Used for receipts."
        error="Enter a valid email."
      >
        <Input />
      </Field>,
    )
    const input = screen.getByRole('textbox')
    expect(input).toBeInvalid()
    expect(input).toHaveAccessibleDescription(
      'Used for receipts. Enter a valid email.',
    )
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email.')
  })

  it('does not claim invalid or describedby when there is nothing to say', () => {
    render(
      <Field label="Email">
        <Input />
      </Field>,
    )
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-describedby')
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid')
  })

  it('marks required controls and hides the asterisk from assistive tech', () => {
    render(
      <Field label="Email" required>
        <Input />
      </Field>,
    )
    expect(screen.getByRole('textbox')).toBeRequired()
    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInTheDocument()
  })

  it('gives each field its own ids', () => {
    render(
      <>
        <Field label="First" hint="a">
          <Input />
        </Field>
        <Field label="Second" hint="b">
          <Input />
        </Field>
      </>,
    )
    const [first, second] = screen.getAllByRole('textbox')
    expect(first.id).not.toBe(second.id)
  })

  it('wires a nested control through the function form', async () => {
    render(
      <Field label="Role" error="Choose a role.">
        {(control) => (
          <Select>
            <SelectTrigger {...control}>
              <SelectValue placeholder="Pick" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">Admin</SelectItem>
            </SelectContent>
          </Select>
        )}
      </Field>,
    )
    const trigger = screen.getByRole('combobox', { name: 'Role' })
    expect(trigger).toBeInvalid()
    expect(trigger).toHaveAccessibleDescription('Choose a role.')
  })

  it('toggles a horizontal checkbox through its label', async () => {
    render(
      <Field label="Updates" hint="Monthly." orientation="horizontal">
        <Checkbox />
      </Field>,
    )
    await userEvent.click(screen.getByText('Updates'))
    expect(screen.getByRole('checkbox', { name: 'Updates' })).toBeChecked()
    expect(screen.getByRole('checkbox')).toHaveAccessibleDescription('Monthly.')
  })

  it('has no axe violations, with and without an error', async () => {
    const { container } = render(
      <>
        <Field label="Name" hint="Your name.">
          <Input />
        </Field>
        <Field label="Email" required error="Invalid.">
          <Input />
        </Field>
      </>,
    )
    await expectNoAxeViolations(container)
  })
})
