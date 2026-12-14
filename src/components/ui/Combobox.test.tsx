import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { Field } from '@/components/form/Field'
import { expectNoAxeViolations } from '@/test/axe'
import { Combobox, type ComboboxProps } from './Combobox'

const frameworks = [
  { value: 'react', label: 'React' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'vue', label: 'Vue' },
]

function BasicCombobox(props: Partial<ComboboxProps>) {
  return (
    <Combobox
      aria-label="Framework"
      options={frameworks}
      placeholder="Pick a framework"
      {...props}
    />
  )
}

const trigger = () => screen.getByRole('combobox', { name: 'Framework' })

describe('Combobox', () => {
  it('lets the user open it and pick an option', async () => {
    render(<BasicCombobox />)
    expect(trigger()).toHaveTextContent('Pick a framework')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()

    await userEvent.click(trigger())
    await userEvent.click(screen.getByRole('option', { name: 'Svelte' }))

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(trigger()).toHaveTextContent('Svelte')
    expect(trigger()).toHaveFocus()
  })

  const optionNames = () =>
    screen.queryAllByRole('option').map((option) => option.textContent)

  it('filters the options by label as the user types', async () => {
    render(
      <BasicCombobox
        options={[
          { value: 'id-ue', label: 'React' },
          { value: 'id-2', label: 'Vue' },
        ]}
      />,
    )
    await userEvent.click(trigger())
    await userEvent.keyboard('ue')

    expect(optionNames()).toEqual(['Vue'])
  })

  it('shows the empty text when nothing matches', async () => {
    render(<BasicCombobox emptyText="No framework found." />)
    await userEvent.click(trigger())
    expect(screen.queryByText('No framework found.')).not.toBeInTheDocument()

    await userEvent.keyboard('zzz')

    expect(optionNames()).toEqual([])
    expect(screen.getByRole('status')).toHaveTextContent('No framework found.')
  })

  const activeOption = () => screen.getByRole('option', { selected: true })

  it('works from the keyboard: open, move, pick', async () => {
    render(<BasicCombobox searchPlaceholder="Search frameworks" />)
    await userEvent.tab()
    expect(trigger()).toHaveFocus()

    await userEvent.keyboard('{Enter}')
    const search = screen.getByRole('combobox', { name: 'Search frameworks' })
    expect(search).toHaveFocus()
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    expect(activeOption()).toHaveTextContent('React')

    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowUp}')
    expect(activeOption()).toHaveTextContent('Svelte')
    expect(search).toHaveAttribute('aria-activedescendant', activeOption().id)

    await userEvent.keyboard('{Enter}')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(trigger()).toHaveTextContent('Svelte')
    expect(trigger()).toHaveFocus()
  })

  it.each(['{ArrowDown}', '{ArrowUp}'])('opens with %s', async (key) => {
    render(<BasicCombobox />)
    await userEvent.tab()
    await userEvent.keyboard(key)
    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('closes with Escape without changing the selection', async () => {
    render(<BasicCombobox />)
    await userEvent.click(trigger())
    await userEvent.keyboard('{ArrowDown}{Escape}')

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(trigger()).toHaveTextContent('Pick a framework')
    expect(trigger()).toHaveFocus()
  })

  it('marks the selected option and starts on it when reopened', async () => {
    render(<BasicCombobox />)
    await userEvent.click(trigger())
    expect(screen.queryByRole('option', { checked: true })).toBeNull()
    await userEvent.click(screen.getByRole('option', { name: 'Vue' }))
    await userEvent.click(trigger())

    expect(screen.getByRole('option', { checked: true })).toHaveTextContent(
      'Vue',
    )
    expect(activeOption()).toHaveTextContent('Vue')
  })

  it('starts on defaultValue and reports each pick', async () => {
    const onValueChange = vi.fn()
    render(<BasicCombobox defaultValue="vue" onValueChange={onValueChange} />)
    expect(trigger()).toHaveTextContent('Vue')

    await userEvent.click(trigger())
    await userEvent.click(screen.getByRole('option', { name: 'React' }))

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('react')
    expect(trigger()).toHaveTextContent('React')
  })

  it('shows the value it is given when controlled', async () => {
    const onValueChange = vi.fn()
    const { rerender } = render(
      <BasicCombobox value="vue" onValueChange={onValueChange} />,
    )
    await userEvent.click(trigger())
    await userEvent.click(screen.getByRole('option', { name: 'React' }))

    expect(onValueChange).toHaveBeenCalledWith('react')
    expect(trigger()).toHaveTextContent('Vue')

    rerender(<BasicCombobox value="svelte" onValueChange={onValueChange} />)
    expect(trigger()).toHaveTextContent('Svelte')
    rerender(<BasicCombobox value="" onValueChange={onValueChange} />)
    expect(trigger()).toHaveTextContent('Pick a framework')
  })

  it('clears when a controlled value is reset to undefined', async () => {
    function ClearableCombobox() {
      const [value, setValue] = useState<string>()
      return (
        <>
          <BasicCombobox value={value} onValueChange={setValue} />
          <button type="button" onClick={() => setValue(undefined)}>
            Reset
          </button>
        </>
      )
    }
    render(<ClearableCombobox />)
    await userEvent.click(trigger())
    await userEvent.click(screen.getByRole('option', { name: 'Vue' }))
    expect(trigger()).toHaveTextContent('Vue')

    await userEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(trigger()).toHaveTextContent('Pick a framework')
  })

  it('shows exactly the options passed in when filtering is off', async () => {
    const onSearchChange = vi.fn()
    render(
      <BasicCombobox shouldFilter={false} onSearchChange={onSearchChange} />,
    )
    await userEvent.click(trigger())
    await userEvent.keyboard('zz')

    expect(onSearchChange).toHaveBeenLastCalledWith('zz')
    expect(optionNames()).toEqual(['React', 'Svelte', 'Vue'])
  })

  it('supports options filtered outside, keeping the picked label', async () => {
    const onSearchChange = vi.fn()
    function AsyncCombobox() {
      const [query, setQuery] = useState('')
      return (
        <BasicCombobox
          shouldFilter={false}
          options={frameworks.filter((option) =>
            option.label.toLowerCase().startsWith(query),
          )}
          onSearchChange={(next) => {
            onSearchChange(next)
            setQuery(next)
          }}
        />
      )
    }
    render(<AsyncCombobox />)

    await userEvent.click(trigger())
    await userEvent.keyboard('v')
    expect(optionNames()).toEqual(['Vue'])
    await userEvent.keyboard('{Enter}')
    expect(trigger()).toHaveTextContent('Vue')

    // Reopening starts a new search, and says so.
    await userEvent.click(trigger())
    expect(onSearchChange).toHaveBeenLastCalledWith('')
    expect(optionNames()).toEqual(['React', 'Svelte', 'Vue'])

    // The selection outlives a result list that no longer contains it.
    await userEvent.keyboard('r{Escape}')
    expect(trigger()).toHaveTextContent('Vue')
  })

  it('takes its label, description and error from Field', async () => {
    render(
      <main>
        <Field
          label="Framework"
          hint="Used for new projects."
          error="Pick a framework."
          required
        >
          <Combobox options={frameworks} />
        </Field>
      </main>,
    )
    expect(trigger()).toHaveAccessibleDescription(
      'Used for new projects. Pick a framework.',
    )
    expect(trigger()).toHaveAttribute('aria-invalid', 'true')
    expect(trigger()).toHaveAttribute('aria-required', 'true')
    await expectNoAxeViolations(document.body)

    await userEvent.click(trigger())
    await expectNoAxeViolations(document.body)
  })

  it('has no axe violations when open, with or without matches', async () => {
    render(
      <main>
        <BasicCombobox defaultValue="vue" />
      </main>,
    )
    await expectNoAxeViolations(document.body)

    await userEvent.click(trigger())
    await expectNoAxeViolations(document.body)

    await userEvent.keyboard('zzz')
    await expectNoAxeViolations(document.body)
  })
})
