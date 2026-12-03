import type { Meta, StoryObj } from '@storybook/react-vite'
import { Label } from './label'
import { Switch } from './switch'

const meta = {
  title: 'Forms/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: { 'aria-label': 'Setting' },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Checked: Story = { args: { defaultChecked: true } }

export const Disabled: Story = { args: { disabled: true } }

export const DisabledChecked: Story = {
  args: { disabled: true, defaultChecked: true },
}

export const Overview: Story = {
  render: () => (
    <div className="grid gap-3">
      {[
        { label: 'Off' },
        { label: 'On', defaultChecked: true },
        { label: 'Disabled off', disabled: true },
        { label: 'Disabled on', disabled: true, defaultChecked: true },
      ].map(({ label, ...props }) => (
        <div key={label} className="flex items-center gap-3">
          <Switch id={`sw-${label}`} {...props} />
          <Label htmlFor={`sw-${label}`}>{label}</Label>
        </div>
      ))}
    </div>
  ),
}
