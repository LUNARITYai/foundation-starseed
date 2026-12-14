import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Checkbox } from './checkbox'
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

// A checked Switch is a selected value, so it takes the same ink as a Checkbox.
export const CheckedMatchesCheckbox: Story = {
  render: () => (
    <div className="grid gap-3">
      {['light', 'dark'].map((theme) => (
        <div
          key={theme}
          data-theme={theme}
          role="group"
          aria-label={theme}
          className="flex items-center gap-3 bg-background p-3"
        >
          <Switch defaultChecked aria-label={`Switch, ${theme}`} />
          <Checkbox defaultChecked aria-label={`Checkbox, ${theme}`} />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const theme of ['light', 'dark']) {
      const row = within(
        within(canvasElement).getByRole('group', { name: theme }),
      )
      const track = getComputedStyle(row.getByRole('switch'))
      const thumb = getComputedStyle(
        row.getByRole('switch').firstElementChild!,
      )
      const checkbox = getComputedStyle(row.getByRole('checkbox'))

      await expect(track.backgroundColor).toBe(checkbox.backgroundColor)
      await expect(track.borderColor).toBe(checkbox.borderColor)
      await expect(thumb.backgroundColor).toBe(checkbox.color)
    }
  },
}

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
