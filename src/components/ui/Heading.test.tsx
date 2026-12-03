import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Heading } from './Heading'

describe('Heading', () => {
  it('renders an h2 by default', () => {
    render(<Heading>Title</Heading>)
    expect(
      screen.getByRole('heading', { level: 2, name: 'Title' }),
    ).toBeInTheDocument()
  })

  it('renders the requested element', () => {
    render(<Heading as="h4">Title</Heading>)
    expect(screen.getByRole('heading', { level: 4 })).toBeInTheDocument()
  })

  it('takes its look from the tag unless a size is given', () => {
    const { rerender } = render(<Heading as="h1">Title</Heading>)
    expect(screen.getByRole('heading')).toHaveClass('text-4xl')
    rerender(
      <Heading as="h1" size="h4">
        Title
      </Heading>,
    )
    expect(screen.getByRole('heading')).toHaveClass('text-xl')
    expect(screen.getByRole('heading')).not.toHaveClass('text-4xl')
  })

  it('gives h6 the smallest size', () => {
    render(<Heading as="h6">Title</Heading>)
    expect(screen.getByRole('heading', { level: 6 })).toHaveClass('text-base')
  })

  it('merges a custom class and forwards the ref', () => {
    let node: HTMLHeadingElement | null = null
    render(
      <Heading
        ref={(el) => {
          node = el
        }}
        className="mt-4"
      >
        Title
      </Heading>,
    )
    expect(node).toBeInstanceOf(HTMLHeadingElement)
    expect(screen.getByRole('heading')).toHaveClass('mt-4')
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <>
        <Heading as="h1">One</Heading>
        <Heading as="h2">Two</Heading>
      </>,
    )
    await expectNoAxeViolations(container)
  })
})
