import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Button } from '../ui/Button'
import { Spinner } from './Spinner'

describe('Spinner', () => {
  it('is a status labelled "Loading" by default', () => {
    render(<Spinner />)
    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument()
  })

  it('takes a custom label', () => {
    render(<Spinner label="Saving draft" />)
    expect(
      screen.getByRole('status', { name: 'Saving draft' }),
    ).toBeInTheDocument()
  })

  it('is hidden from assistive technology when aria-hidden', () => {
    render(<Spinner aria-hidden />)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.queryByText('Loading')).not.toBeInTheDocument()
  })

  it('has a size for each button size', () => {
    const { container } = render(
      <>
        <Spinner size="sm" />
        <Spinner />
        <Spinner size="lg" />
      </>,
    )
    const icons = Array.from(container.querySelectorAll('svg'))
    expect(icons[0]).toHaveClass('size-3.5!')
    expect(icons[1]).toHaveClass('size-4!')
    expect(icons[2]).toHaveClass('size-5!')
  })

  it('keeps a pulse for reduced motion', () => {
    const { container } = render(<Spinner />)
    expect(container.querySelector('svg')).toHaveClass(
      'motion-reduce:animate-pulse',
    )
  })

  it('merges a custom class and forwards the ref', () => {
    let node: HTMLSpanElement | null = null
    render(
      <Spinner
        ref={(el) => {
          node = el
        }}
        className="mt-2"
      />,
    )
    expect(node).toBeInstanceOf(HTMLSpanElement)
    expect(screen.getByRole('status')).toHaveClass('mt-2')
  })

  it('has no axe violations', async () => {
    const { container } = render(<Spinner />)
    await expectNoAxeViolations(container)
  })

  it('shows no second status inside a loading Button', () => {
    const { container } = render(<Button loading>Save</Button>)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(container.querySelector('[data-spinner]')).toBeInTheDocument()
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
