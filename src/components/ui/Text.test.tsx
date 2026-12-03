import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Text } from './Text'

describe('Text', () => {
  it('renders a paragraph by default', () => {
    render(<Text>Body copy</Text>)
    expect(screen.getByText('Body copy').tagName).toBe('P')
  })

  it('renders the requested element', () => {
    render(<Text as="span">Inline</Text>)
    expect(screen.getByText('Inline').tagName).toBe('SPAN')
  })

  it('applies the variant', () => {
    render(<Text variant="small">Small</Text>)
    expect(screen.getByText('Small')).toHaveClass('text-sm')
  })

  it('mutes labels and captions unless a tone is given', () => {
    const { rerender } = render(<Text variant="label">Label</Text>)
    expect(screen.getByText('Label')).toHaveClass('text-muted-foreground')
    rerender(
      <Text variant="label" tone="default">
        Label
      </Text>,
    )
    expect(screen.getByText('Label')).toHaveClass('text-foreground')
    expect(screen.getByText('Label')).not.toHaveClass('text-muted-foreground')
  })

  it('keeps body copy at full contrast by default', () => {
    render(<Text>Body</Text>)
    expect(screen.getByText('Body')).toHaveClass('text-foreground')
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <>
        <Text variant="lead">Lead</Text>
        <Text variant="caption">Caption</Text>
        <Text variant="label">Label</Text>
      </>,
    )
    await expectNoAxeViolations(container)
  })
})
