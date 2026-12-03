import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { toast } from 'sonner'
import { Toaster } from './sonner'

describe('Toaster', () => {
  afterEach(() => {
    act(() => {
      toast.dismiss()
    })
  })

  it('announces toasts in a polite live region', async () => {
    render(<Toaster />)
    act(() => {
      toast.success('Settings saved', {
        description: 'Everything is up to date.',
      })
    })
    expect(await screen.findByText('Settings saved')).toBeInTheDocument()
    expect(screen.getByText('Everything is up to date.')).toBeInTheDocument()
    expect(
      screen.getByRole('region', { name: /notifications/i }),
    ).toHaveAttribute('aria-live', 'polite')
  })

  it('shows an action button that can be reached by name', async () => {
    render(<Toaster />)
    act(() => {
      toast('Member removed', { action: { label: 'Undo', onClick: () => {} } })
    })
    expect(
      await screen.findByRole('button', { name: 'Undo' }),
    ).toBeInTheDocument()
  })

  it('has no axe violations with a toast on screen', async () => {
    const { baseElement } = render(
      <main>
        <Toaster />
      </main>,
    )
    act(() => {
      toast('Member removed', { action: { label: 'Undo', onClick: () => {} } })
    })
    await screen.findByText('Member removed')
    await expectNoAxeViolations(baseElement)
  })
})
