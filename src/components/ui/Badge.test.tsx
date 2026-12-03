import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Badge } from './Badge'

describe('Badge', () => {
  it('renders its text', () => {
    render(<Badge variant="success">Active</Badge>)
    expect(screen.getByText('Active')).toBeInTheDocument()
  })

  it('has no axe violations in any variant', async () => {
    const { container } = render(
      <>
        {(
          [
            'default',
            'secondary',
            'outline',
            'destructive',
            'success',
            'warning',
            'info',
          ] as const
        ).map((variant) => (
          <Badge key={variant} variant={variant}>
            {variant}
          </Badge>
        ))}
      </>,
    )
    await expectNoAxeViolations(container)
  })
})
