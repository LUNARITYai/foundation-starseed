import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Progress } from './Progress'

describe('Progress', () => {
  it('exposes a progressbar with its value and name', () => {
    render(<Progress value={40} aria-label="Upload" />)
    const bar = screen.getByRole('progressbar', { name: 'Upload' })
    expect(bar).toHaveAttribute('aria-valuenow', '40')
    expect(bar).toHaveAttribute('aria-valuemin', '0')
    expect(bar).toHaveAttribute('aria-valuemax', '100')
  })

  it('omits aria-valuenow when indeterminate', () => {
    render(<Progress aria-label="Loading" />)
    expect(screen.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow')
  })

  it('clamps the fill to the range', () => {
    const { rerender } = render(<Progress value={150} aria-label="Upload" />)
    expect(screen.getByRole('progressbar').firstElementChild).toHaveStyle({
      width: '100%',
    })
    rerender(<Progress value={-5} aria-label="Upload" />)
    expect(screen.getByRole('progressbar').firstElementChild).toHaveStyle({
      width: '0%',
    })
  })

  it('respects a custom max', () => {
    render(<Progress value={5} max={20} aria-label="Steps" />)
    expect(screen.getByRole('progressbar').firstElementChild).toHaveStyle({
      width: '25%',
    })
  })

  it('fills with the status color of its variant', () => {
    const { rerender } = render(<Progress value={50} aria-label="Upload" />)
    const fill = () => screen.getByRole('progressbar').firstElementChild
    expect(fill()).toHaveClass('bg-primary')
    rerender(<Progress value={100} variant="success" aria-label="Upload" />)
    expect(fill()).toHaveClass('bg-success')
    rerender(<Progress value={60} variant="destructive" aria-label="Upload" />)
    expect(fill()).toHaveClass('bg-destructive')
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <>
        <Progress value={60} aria-label="Determinate" />
        <Progress aria-label="Indeterminate" />
      </>,
    )
    await expectNoAxeViolations(container)
  })
})
