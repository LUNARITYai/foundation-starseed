import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { Field } from '@/components/form/Field'
import { expectNoAxeViolations } from '@/test/axe'
import { Slider } from './slider'

describe('Slider', () => {
  it('exposes one slider with its value and bounds for a single value', () => {
    render(<Slider aria-label="Volume" defaultValue={[30]} max={80} />)

    const slider = screen.getByRole('slider', { name: 'Volume' })
    expect(slider).toHaveAttribute('aria-valuenow', '30')
    expect(slider).toHaveAttribute('aria-valuemin', '0')
    expect(slider).toHaveAttribute('aria-valuemax', '80')
    expect(screen.getAllByRole('slider')).toHaveLength(1)
  })

  it('exposes two sliders with their own labels for a range', () => {
    render(
      <Slider
        thumbLabels={['Lowest price', 'Highest price']}
        defaultValue={[20, 80]}
      />,
    )

    expect(screen.getAllByRole('slider')).toHaveLength(2)
    expect(
      screen.getByRole('slider', { name: 'Lowest price' }),
    ).toHaveAttribute('aria-valuenow', '20')
    expect(
      screen.getByRole('slider', { name: 'Highest price' }),
    ).toHaveAttribute('aria-valuenow', '80')
  })

  it('names the two ends Minimum and Maximum by default', () => {
    render(<Slider defaultValue={[20, 80]} />)

    expect(screen.getByRole('slider', { name: 'Minimum' })).toBeInTheDocument()
    expect(screen.getByRole('slider', { name: 'Maximum' })).toBeInTheDocument()
  })

  it('steps with the arrow keys, Page Up/Down and Home/End within bounds', async () => {
    render(
      <Slider
        aria-label="Volume"
        defaultValue={[50]}
        min={10}
        max={200}
        step={5}
      />,
    )
    const slider = screen.getByRole('slider')
    const expectValue = (value: string) =>
      expect(slider).toHaveAttribute('aria-valuenow', value)

    await userEvent.tab()
    expect(slider).toHaveFocus()

    await userEvent.keyboard('{ArrowRight}')
    expectValue('55')
    await userEvent.keyboard('{ArrowUp}')
    expectValue('60')
    await userEvent.keyboard('{ArrowLeft}{ArrowDown}')
    expectValue('50')
    await userEvent.keyboard('{PageUp}')
    expectValue('100')
    await userEvent.keyboard('{PageDown}')
    expectValue('50')
    await userEvent.keyboard('{End}{ArrowRight}')
    expectValue('200')
    await userEvent.keyboard('{Home}{ArrowLeft}')
    expectValue('10')
  })

  it('reports changes without moving on its own when controlled', async () => {
    const onValueChange = vi.fn()
    const { rerender } = render(
      <Slider value={[20, 80]} onValueChange={onValueChange} />,
    )
    const minimum = screen.getByRole('slider', { name: 'Minimum' })

    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    expect(onValueChange).toHaveBeenLastCalledWith([21, 80])
    expect(minimum).toHaveAttribute('aria-valuenow', '20')

    rerender(<Slider value={[40, 80]} onValueChange={onValueChange} />)
    expect(minimum).toHaveAttribute('aria-valuenow', '40')
  })

  it('takes the label, description and error of a Field', async () => {
    const { container } = render(
      <Field
        label="Volume"
        hint="Applies to alerts."
        error="Too loud."
        required
      >
        <Slider defaultValue={[90]} />
      </Field>,
    )
    const slider = screen.getByRole('slider', { name: 'Volume' })

    expect(slider).toHaveAccessibleDescription('Applies to alerts. Too loud.')
    expect(slider).toHaveAttribute('aria-invalid', 'true')
    await expectNoAxeViolations(container)
  })

  it('names a range inside a Field as a group of two labelled ends', async () => {
    const { container } = render(
      <Field label="Price" error="Pick a narrower range.">
        <Slider defaultValue={[20, 80]} />
      </Field>,
    )

    expect(screen.getByRole('group', { name: 'Price' })).toBeInTheDocument()
    for (const name of ['Minimum', 'Maximum']) {
      const thumb = screen.getByRole('slider', { name })
      expect(thumb).toHaveAccessibleDescription('Pick a narrower range.')
      expect(thumb).toHaveAttribute('aria-invalid', 'true')
    }
    await expectNoAxeViolations(container)
  })

  it('cannot be focused or changed when disabled', async () => {
    const onValueChange = vi.fn()
    render(
      <Slider
        aria-label="Volume"
        disabled
        defaultValue={[30]}
        onValueChange={onValueChange}
      />,
    )
    const slider = screen.getByRole('slider')

    await userEvent.tab()
    expect(slider).not.toHaveFocus()
    expect(slider).toHaveAttribute('aria-disabled', 'true')
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
