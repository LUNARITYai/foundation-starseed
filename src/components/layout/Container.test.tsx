import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Container } from './Container'

describe('Container', () => {
  it('renders its children', () => {
    render(<Container>Content</Container>)
    expect(screen.getByText('Content')).toBeInTheDocument()
  })

  it('centers and constrains width by default (xl)', () => {
    render(<Container>Content</Container>)
    expect(screen.getByText('Content')).toHaveClass(
      'mx-auto',
      'w-full',
      'max-w-screen-xl',
    )
  })

  it.each([
    ['sm', 'max-w-screen-sm'],
    ['lg', 'max-w-screen-lg'],
    ['full', 'max-w-full'],
  ] as const)('applies the %s max width', (maxWidth, expected) => {
    render(<Container maxWidth={maxWidth}>Content</Container>)
    expect(screen.getByText('Content')).toHaveClass(expected)
  })

  it('merges a custom class and forwards the ref', () => {
    let node: HTMLDivElement | null = null
    render(
      <Container
        ref={(el) => {
          node = el
        }}
        className="py-6"
      >
        Content
      </Container>,
    )
    expect(node).toBeInstanceOf(HTMLDivElement)
    expect(screen.getByText('Content')).toHaveClass('py-6')
  })
})
