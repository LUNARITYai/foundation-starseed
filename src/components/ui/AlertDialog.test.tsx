import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './alert-dialog'

function Confirm({ onAction = () => {} }: { onAction?: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger>Delete project</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete project?</AlertDialogTitle>
          <AlertDialogDescription>It cannot be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={onAction}>
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

describe('AlertDialog', () => {
  it('puts focus on Cancel when opened', async () => {
    render(<Confirm />)
    await userEvent.click(screen.getByText('Delete project'))
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus()
  })

  it('is named by its title and described by its description', async () => {
    render(<Confirm />)
    await userEvent.click(screen.getByText('Delete project'))
    const dialog = screen.getByRole('alertdialog', { name: 'Delete project?' })
    expect(dialog).toHaveAccessibleDescription('It cannot be undone.')
  })

  it('does not close when clicking outside', async () => {
    render(<Confirm />)
    await userEvent.click(screen.getByText('Delete project'))
    fireEvent.pointerDown(document.body)
    fireEvent.click(document.body)
    expect(screen.getByRole('alertdialog')).toBeInTheDocument()
  })

  it('cancels with Escape without calling the action', async () => {
    const onAction = vi.fn()
    render(<Confirm onAction={onAction} />)
    await userEvent.click(screen.getByText('Delete project'))
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    expect(onAction).not.toHaveBeenCalled()
  })

  it('calls the handler and closes when the action is chosen', async () => {
    const onAction = vi.fn()
    render(<Confirm onAction={onAction} />)
    await userEvent.click(screen.getByText('Delete project'))
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(onAction).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
  })

  it('gives the action the destructive button style', async () => {
    render(<Confirm />)
    await userEvent.click(screen.getByText('Delete project'))
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveClass(
      'bg-destructive',
    )
  })

  it('has no accessibility violations', async () => {
    render(<Confirm />)
    await userEvent.click(screen.getByText('Delete project'))
    await expectNoAxeViolations(screen.getByRole('alertdialog'))
  })
})
