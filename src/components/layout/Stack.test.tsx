import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Stack } from './Stack'

// Layout props map to utility classes; this is the one place that mapping is
// the behavior, so a few assertions are warranted.
describe('Stack', () => {
  it('renders children in a column by default', () => {
    render(
      <Stack data-testid="stack">
        <span>One</span>
        <span>Two</span>
      </Stack>,
    )
    expect(screen.getByTestId('stack')).toHaveClass('flex-col')
    expect(screen.getByText('Two')).toBeInTheDocument()
  })

  it('wraps only when asked to', () => {
    const { rerender } = render(<Stack data-testid="stack" direction="row" />)
    expect(screen.getByTestId('stack')).toHaveClass('flex-nowrap')
    rerender(<Stack data-testid="stack" direction="row" wrap />)
    expect(screen.getByTestId('stack')).toHaveClass('flex-wrap')
  })

  it('supports the larger spacing-scale gaps', () => {
    render(<Stack data-testid="stack" gap={12} />)
    expect(screen.getByTestId('stack')).toHaveClass('gap-12')
  })
})
