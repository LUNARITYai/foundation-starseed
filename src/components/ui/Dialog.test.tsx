import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from './dialog'

function BasicDialog() {
  return (
    <Dialog>
      <DialogTrigger>Open</DialogTrigger>
      <DialogContent>
        <DialogTitle>Dialog Title</DialogTitle>
        <DialogDescription>Dialog description text.</DialogDescription>
      </DialogContent>
    </Dialog>
  )
}

describe('Dialog', () => {
  it('does not show content initially', () => {
    render(<BasicDialog />)
    expect(screen.queryByText('Dialog Title')).not.toBeInTheDocument()
  })

  it('shows content when trigger is clicked', async () => {
    render(<BasicDialog />)
    await userEvent.click(screen.getByText('Open'))
    expect(screen.getByText('Dialog Title')).toBeInTheDocument()
    expect(screen.getByText('Dialog description text.')).toBeInTheDocument()
  })

  it('closes when the close button is clicked', async () => {
    render(<BasicDialog />)
    await userEvent.click(screen.getByText('Open'))
    expect(screen.getByText('Dialog Title')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /close/i }))
    expect(screen.queryByText('Dialog Title')).not.toBeInTheDocument()
  })

  it('is a named, described modal dialog', async () => {
    render(<BasicDialog />)
    await userEvent.click(screen.getByText('Open'))
    const dialog = screen.getByRole('dialog', { name: 'Dialog Title' })
    expect(dialog).toHaveAccessibleDescription('Dialog description text.')
  })

  it('closes on Escape and returns focus to the trigger', async () => {
    render(<BasicDialog />)
    const trigger = screen.getByText('Open')
    await userEvent.click(trigger)
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('moves focus into the dialog and keeps Tab inside it', async () => {
    render(<BasicDialog />)
    await userEvent.click(screen.getByText('Open'))
    expect(screen.getByRole('dialog')).toContainElement(
      document.activeElement as HTMLElement,
    )
    await userEvent.tab()
    await userEvent.tab()
    expect(screen.getByRole('dialog')).toContainElement(
      document.activeElement as HTMLElement,
    )
  })

  it('has no axe violations while open', async () => {
    render(<BasicDialog />)
    await userEvent.click(screen.getByText('Open'))
    await expectNoAxeViolations(screen.getByRole('dialog'))
  })
})
