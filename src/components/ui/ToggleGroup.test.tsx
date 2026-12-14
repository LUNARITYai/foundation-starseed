import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { ToggleGroup, ToggleGroupItem } from './toggle-group'

describe('ToggleGroup', () => {
  it('keeps one item pressed in single mode', async () => {
    render(
      <ToggleGroup type="single" aria-label="View" defaultValue="list">
        <ToggleGroupItem value="list">List</ToggleGroupItem>
        <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
      </ToggleGroup>,
    )
    expect(screen.getByRole('radiogroup', { name: 'View' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'List' })).toBeChecked()

    await userEvent.click(screen.getByRole('radio', { name: 'Grid' }))
    expect(screen.getByRole('radio', { name: 'Grid' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'List' })).not.toBeChecked()
  })

  it('toggles items independently in multiple mode', async () => {
    render(
      <ToggleGroup type="multiple" aria-label="Formatting">
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      </ToggleGroup>,
    )
    const bold = screen.getByRole('button', { name: 'Bold' })
    const italic = screen.getByRole('button', { name: 'Italic' })

    await userEvent.click(bold)
    await userEvent.click(italic)
    expect(bold).toHaveAttribute('aria-pressed', 'true')
    expect(italic).toHaveAttribute('aria-pressed', 'true')

    await userEvent.click(bold)
    expect(bold).toHaveAttribute('aria-pressed', 'false')
    expect(italic).toHaveAttribute('aria-pressed', 'true')
  })

  it('moves with the arrow keys and toggles with Space and Enter', async () => {
    render(
      <ToggleGroup type="multiple" aria-label="Formatting">
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      </ToggleGroup>,
    )
    const bold = screen.getByRole('button', { name: 'Bold' })
    const italic = screen.getByRole('button', { name: 'Italic' })

    await userEvent.tab()
    expect(bold).toHaveFocus()
    // Radix moves focus on a timeout.
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => expect(italic).toHaveFocus())

    await userEvent.keyboard(' ')
    expect(italic).toHaveAttribute('aria-pressed', 'true')
    await userEvent.keyboard('{Enter}')
    expect(italic).toHaveAttribute('aria-pressed', 'false')
  })

  it('follows a controlled value and reports changes', async () => {
    const onValueChange = vi.fn()
    const Controlled = ({ value }: { value: string }) => (
      <ToggleGroup
        type="single"
        aria-label="View"
        value={value}
        onValueChange={onValueChange}
      >
        <ToggleGroupItem value="list">List</ToggleGroupItem>
        <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
      </ToggleGroup>
    )
    const { rerender } = render(<Controlled value="list" />)

    await userEvent.click(screen.getByRole('radio', { name: 'Grid' }))
    expect(onValueChange).toHaveBeenCalledWith('grid')
    expect(screen.getByRole('radio', { name: 'List' })).toBeChecked()

    rerender(<Controlled value="grid" />)
    expect(screen.getByRole('radio', { name: 'Grid' })).toBeChecked()
  })

  it('does not toggle a disabled group', async () => {
    const onValueChange = vi.fn()
    render(
      <ToggleGroup
        type="multiple"
        aria-label="Formatting"
        disabled
        onValueChange={onValueChange}
      >
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      </ToggleGroup>,
    )
    await userEvent.click(screen.getByRole('button', { name: 'Bold' }))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it.each(['single', 'multiple'] as const)(
    'has no axe violations in %s mode',
    async (type) => {
      const { container } = render(
        <ToggleGroup type={type} aria-label="Formatting">
          <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
          <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
        </ToggleGroup>,
      )
      await expectNoAxeViolations(container)
    },
  )
})
