import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field } from '../form/Field'
import { Slider } from './slider'

const meta = {
  title: 'Forms/Slider',
  component: Slider,
  tags: ['autodocs'],
  args: { 'aria-label': 'Volume', defaultValue: [40] },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Range: Story = {
  args: {
    'aria-label': 'Price',
    defaultValue: [20, 70],
    thumbLabels: ['Minimum', 'Maximum'],
  },
}

export const Disabled: Story = { args: { disabled: true } }

export const InField: Story = {
  render: () => (
    <div className="grid gap-4">
      <Field label="Volume" hint="Applies to alerts.">
        <Slider defaultValue={[40]} />
      </Field>
      <Field label="Price" error="Pick a narrower range.">
        <Slider defaultValue={[10, 90]} />
      </Field>
    </div>
  ),
}
