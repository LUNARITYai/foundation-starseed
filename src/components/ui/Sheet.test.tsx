import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
  type SheetContentProps,
} from './sheet'

function BasicSheet({
  side,
  ...props
}: React.ComponentProps<typeof Sheet> & Pick<SheetContentProps, 'side'>) {
  return (
    <Sheet {...props}>
      <SheetTrigger>Open</SheetTrigger>
      <SheetContent side={side}>
        <SheetTitle>Edit member</SheetTitle>
        <SheetDescription>Change the role of this member.</SheetDescription>
        <SheetClose>Cancel</SheetClose>
      </SheetContent>
    </Sheet>
  )
}

describe('Sheet', () => {
  it('opens as a named, described dialog from its trigger', async () => {
    render(<BasicSheet />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Open' }))
    expect(
      screen.getByRole('dialog', { name: 'Edit member' }),
    ).toHaveAccessibleDescription('Change the role of this member.')
  })

  it('moves focus into the sheet and keeps Tab inside it', async () => {
    render(
      <>
        <button>Before</button>
        <BasicSheet />
        <button>After</button>
      </>,
    )
    await userEvent.click(screen.getByRole('button', { name: 'Open' }))
    const sheet = screen.getByRole('dialog')
    for (let i = 0; i < 4; i++) {
      expect(sheet).toContainElement(document.activeElement as HTMLElement)
      await userEvent.tab()
    }
  })

  it('opens from the keyboard, closes on Escape and returns focus', async () => {
    render(<BasicSheet />)
    const trigger = screen.getByRole('button', { name: 'Open' })
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it.each(['Close', 'Cancel'])('closes from the %s button', async (name) => {
    render(<BasicSheet />)
    await userEvent.click(screen.getByRole('button', { name: 'Open' }))
    await userEvent.click(screen.getByRole('button', { name }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('leaves open state to the caller when controlled', async () => {
    const onOpenChange = vi.fn()
    const { rerender } = render(
      <BasicSheet open={false} onOpenChange={onOpenChange} />,
    )
    await userEvent.click(screen.getByRole('button', { name: 'Open' }))
    expect(onOpenChange).toHaveBeenLastCalledWith(true)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    rerender(<BasicSheet open onOpenChange={onOpenChange} />)
    await userEvent.keyboard('{Escape}')
    expect(onOpenChange).toHaveBeenLastCalledWith(false)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it.each(['right', 'left', 'top', 'bottom'] as const)(
    'has no axe violations while open on the %s side',
    async (side) => {
      render(<BasicSheet side={side} defaultOpen />)
      await expectNoAxeViolations(screen.getByRole('dialog'))
    },
  )
})
