import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Alert, AlertTitle, AlertDescription } from './Alert'

describe('Alert', () => {
  it('announces problems assertively and neutral notes politely', () => {
    const { rerender } = render(
      <Alert variant="destructive">
        <AlertTitle>Failed</AlertTitle>
      </Alert>,
    )
    expect(screen.getByRole('alert')).toBeInTheDocument()

    rerender(
      <Alert variant="warning">
        <AlertTitle>Careful</AlertTitle>
      </Alert>,
    )
    expect(screen.getByRole('alert')).toBeInTheDocument()

    rerender(
      <Alert variant="info">
        <AlertTitle>FYI</AlertTitle>
      </Alert>,
    )
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('renders title and description', () => {
    render(
      <Alert>
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Something happened.</AlertDescription>
      </Alert>,
    )
    expect(screen.getByText('Heads up')).toBeInTheDocument()
    expect(screen.getByText('Something happened.')).toBeInTheDocument()
  })

  it('shows a decorative icon per variant and lets it be hidden', () => {
    const { container, rerender } = render(
      <Alert variant="success">
        <AlertTitle>Done</AlertTitle>
      </Alert>,
    )
    const icon = container.querySelector('svg')
    expect(icon).toHaveAttribute('aria-hidden', 'true')

    rerender(
      <Alert variant="success" icon={null}>
        <AlertTitle>Done</AlertTitle>
      </Alert>,
    )
    expect(container.querySelector('svg')).toBeNull()
  })

  it('has no axe violations in any variant', async () => {
    const { container } = render(
      <>
        {(
          ['default', 'info', 'success', 'warning', 'destructive'] as const
        ).map((variant) => (
          <Alert key={variant} variant={variant}>
            <AlertTitle>{variant}</AlertTitle>
            <AlertDescription>Description</AlertDescription>
          </Alert>
        ))}
      </>,
    )
    await expectNoAxeViolations(container)
  })

  it('keeps its title out of the heading outline', () => {
    render(
      <Alert>
        <AlertTitle>Heads up</AlertTitle>
      </Alert>,
    )
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
  })
})
