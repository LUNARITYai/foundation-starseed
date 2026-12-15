import { Field, Slider } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Slider',
  source: 'ui/slider.tsx',
  group: 'Forms',
  summary:
    'Picks a number, or a range with two values, where the position between the bounds matters more than the exact figure. Use an Input when people need to type it.',
  a11y: 'Each thumb has role="slider" and its own name (thumbLabels, Minimum and Maximum by default). Arrow keys step, Page Up and Page Down jump, Home and End go to the bounds.',
  examples: [
    {
      title: 'Single value and range',
      layout: 'stack',
      render: () => (
        <>
          <Slider aria-label="Volume" defaultValue={[40]} />
          <Slider
            aria-label="Price"
            thumbLabels={['Lowest price', 'Highest price']}
            defaultValue={[200, 700]}
            max={1000}
            step={10}
          />
          <Slider aria-label="Disabled" defaultValue={[60]} disabled />
        </>
      ),
    },
    {
      title: 'In a field',
      layout: 'stack',
      render: () => (
        <>
          <Field label="Opacity" hint="In steps of 5.">
            <Slider defaultValue={[80]} step={5} />
          </Field>
          <Field label="Budget" error="Widen the range to see results.">
            <Slider defaultValue={[45, 55]} />
          </Field>
        </>
      ),
    },
  ],
})
