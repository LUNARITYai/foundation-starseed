import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Skeleton } from './skeleton'

describe('Skeleton', () => {
  it('is hidden from assistive tech so only the busy region is announced', () => {
    render(
      <div aria-busy="true" role="status" aria-label="Loading members">
        <Skeleton data-testid="line" />
      </div>,
    )
    expect(screen.getByTestId('line')).toHaveAttribute('aria-hidden', 'true')
    expect(
      screen.getByRole('status', { name: 'Loading members' }),
    ).toHaveAttribute('aria-busy', 'true')
  })
})
