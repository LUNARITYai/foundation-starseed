import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Separator } from './separator'

describe('Separator', () => {
  it('is decorative by default (hidden from assistive tech)', () => {
    render(<Separator data-testid="sep" />)
    expect(screen.queryByRole('separator')).not.toBeInTheDocument()
  })

  it('exposes orientation when not decorative', () => {
    render(<Separator decorative={false} orientation="vertical" />)
    expect(screen.getByRole('separator')).toHaveAttribute(
      'aria-orientation',
      'vertical',
    )
  })

  it('has no axe violations', async () => {
    const { container } = render(<Separator />)
    await expectNoAxeViolations(container)
  })
})
