import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './checkbox'
import { Label } from './label'

const meta = {
  title: 'Forms/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: { 'aria-label': 'Option' },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Checked: Story = {
  args: { defaultChecked: true },
}

export const Indeterminate: Story = {
  args: { checked: 'indeterminate' },
}

export const Invalid: Story = {
  args: { 'aria-invalid': true },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const DisabledChecked: Story = {
  args: { disabled: true, defaultChecked: true },
}

export const Overview: Story = {
  render: () => (
    <div className="grid gap-3">
      {[
        { label: 'Unchecked' },
        { label: 'Checked', defaultChecked: true },
        { label: 'Indeterminate', checked: 'indeterminate' as const },
        { label: 'Invalid', 'aria-invalid': true as const },
        { label: 'Disabled', disabled: true },
        { label: 'Disabled checked', disabled: true, defaultChecked: true },
      ].map(({ label, ...props }) => (
        <div key={label} className="flex items-center gap-3">
          <Checkbox id={`cb-${label}`} {...props} />
          <Label htmlFor={`cb-${label}`}>{label}</Label>
        </div>
      ))}
    </div>
  ),
}
