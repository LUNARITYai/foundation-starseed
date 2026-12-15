import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from './command'

function Palette({ onSelect = () => {} }: { onSelect?: () => void }) {
  return (
    <main>
      <Command label="Search actions">
        <CommandInput placeholder="Type a command" />
        <CommandEmpty>Nothing found.</CommandEmpty>
        <CommandList label="Actions">
          <CommandGroup heading="Project">
            <CommandItem onSelect={onSelect}>New project</CommandItem>
            <CommandItem disabled>Archive project</CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Account">
            <CommandItem>Sign out</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </main>
  )
}

const input = () => screen.getByRole('combobox', { name: 'Search actions' })

describe('Command', () => {
  it('exposes a search box over a grouped list', async () => {
    render(<Palette />)
    expect(screen.getByRole('listbox', { name: 'Actions' })).toBeVisible()
    expect(screen.getByRole('group', { name: 'Project' })).toBeVisible()
    expect(screen.getAllByRole('option')).toHaveLength(3)
    await expectNoAxeViolations(document.body)
  })

  it('runs the active item with Enter and skips disabled ones', async () => {
    const onSelect = vi.fn()
    render(<Palette onSelect={onSelect} />)

    await userEvent.click(input())
    await userEvent.keyboard('{Enter}')
    expect(onSelect).toHaveBeenCalledOnce()

    await userEvent.keyboard('{ArrowDown}')
    expect(screen.getByRole('option', { selected: true })).toHaveTextContent(
      'Sign out',
    )
  })

  it('filters as the user types and reports when nothing matches', async () => {
    render(<Palette />)
    await userEvent.type(input(), 'sign')
    expect(screen.getByRole('option')).toHaveTextContent('Sign out')

    await userEvent.type(input(), 'zzz')
    expect(screen.queryByRole('option')).not.toBeInTheDocument()
    expect(screen.getByText('Nothing found.')).toBeVisible()
    await expectNoAxeViolations(document.body)
  })

  // How an inline Command avoids scrolling the page to itself on load.
  it('highlights nothing until used when defaultValue matches no item', async () => {
    const scrollIntoView = vi.spyOn(HTMLElement.prototype, 'scrollIntoView')
    render(
      <Command label="Search actions" defaultValue="none">
        <CommandInput />
        <CommandList>
          <CommandItem>New project</CommandItem>
        </CommandList>
      </Command>,
    )
    expect(
      screen.queryByRole('option', { selected: true }),
    ).not.toBeInTheDocument()
    expect(scrollIntoView).not.toHaveBeenCalled()

    await userEvent.click(input())
    await userEvent.keyboard('{ArrowDown}')
    expect(screen.getByRole('option', { selected: true })).toBeInTheDocument()
    scrollIntoView.mockRestore()
  })
})
