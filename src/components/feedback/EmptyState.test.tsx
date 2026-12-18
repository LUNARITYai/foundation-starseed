import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Button } from '../ui/Button'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateMedia,
  EmptyStateTitle,
} from './EmptyState'

describe('EmptyState', () => {
  it('takes the title heading level from the caller', () => {
    const { rerender } = render(
      <EmptyState>
        <EmptyStateTitle as="h3">No results</EmptyStateTitle>
      </EmptyState>,
    )
    expect(
      screen.getByRole('heading', { level: 3, name: 'No results' }),
    ).toBeInTheDocument()

    rerender(
      <EmptyState>
        <EmptyStateTitle as="h5">No results</EmptyStateTitle>
      </EmptyState>,
    )
    expect(screen.getByRole('heading', { level: 5 })).toBeInTheDocument()
  })

  it('lets keyboard users reach actions, which keep Button behavior', async () => {
    const onClick = vi.fn()
    const user = userEvent.setup()
    render(
      <EmptyState>
        <EmptyStateTitle as="h2">Nothing here</EmptyStateTitle>
        <EmptyStateActions>
          <Button onClick={onClick}>Create</Button>
          <Button variant="outline" disabled>
            Import
          </Button>
        </EmptyStateActions>
      </EmptyState>,
    )
    await user.tab()
    expect(screen.getByRole('button', { name: 'Create' })).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(onClick).toHaveBeenCalledOnce()
    expect(screen.getByRole('button', { name: 'Import' })).toBeDisabled()
  })

  it('hides decorative media from assistive tech', () => {
    render(
      <EmptyState>
        <EmptyStateMedia data-testid="media">
          <svg />
        </EmptyStateMedia>
        <EmptyStateTitle>Empty</EmptyStateTitle>
      </EmptyState>,
    )
    expect(screen.getByTestId('media')).toHaveAttribute('aria-hidden', 'true')
  })

  it('merges a custom class and forwards the ref', () => {
    let node: HTMLDivElement | null = null
    render(
      <EmptyState
        ref={(el) => {
          node = el
        }}
        className="mt-2"
        data-testid="root"
      >
        <EmptyStateTitle>Empty</EmptyStateTitle>
      </EmptyState>,
    )
    expect(node).toBeInstanceOf(HTMLDivElement)
    expect(screen.getByTestId('root')).toHaveClass('mt-2')
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <main>
        <EmptyState>
          <EmptyStateMedia>
            <svg />
          </EmptyStateMedia>
          <EmptyStateTitle as="h1">No projects</EmptyStateTitle>
          <EmptyStateDescription>
            Create one to get started.
          </EmptyStateDescription>
          <EmptyStateActions>
            <Button>Create project</Button>
          </EmptyStateActions>
        </EmptyState>
      </main>,
    )
    await expectNoAxeViolations(container)
  })
})
