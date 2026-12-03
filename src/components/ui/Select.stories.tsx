import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from './select'

const meta = {
  title: 'Forms/Select',
  component: Select,
  tags: ['autodocs'],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

const Options = () => (
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Roles</SelectLabel>
      <SelectItem value="owner">Owner</SelectItem>
      <SelectItem value="admin">Admin</SelectItem>
      <SelectItem value="member">Member</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectItem value="guest" disabled>
      Guest (unavailable)
    </SelectItem>
  </SelectContent>
)

export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-56" aria-label="Role">
        <SelectValue placeholder="Select a role" />
      </SelectTrigger>
      <Options />
    </Select>
  ),
}

export const WithDefaultValue: Story = {
  render: () => (
    <Select defaultValue="admin">
      <SelectTrigger className="w-56" aria-label="Role">
        <SelectValue />
      </SelectTrigger>
      <Options />
    </Select>
  ),
}

export const Invalid: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-56" aria-label="Role" aria-invalid>
        <SelectValue placeholder="Select a role" />
      </SelectTrigger>
      <Options />
    </Select>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Select disabled>
      <SelectTrigger className="w-56" aria-label="Role">
        <SelectValue placeholder="Disabled" />
      </SelectTrigger>
      <Options />
    </Select>
  ),
}

// Radix hides the rest of the page with aria-hidden while a modal layer is open
// and traps focus inside it, but the trigger is still formally focusable, which
// axe reports. This is the expected shape of an open modal layer, so the rule is
// switched off for the stories that render one open.
const openLayerA11y = {
  config: { rules: [{ id: 'aria-hidden-focus', enabled: false }] },
}

export const Open: Story = {
  parameters: { a11y: openLayerA11y },
  render: () => (
    <div className="h-64">
      <Select defaultOpen defaultValue="admin">
        <SelectTrigger className="w-56" aria-label="Role">
          <SelectValue />
        </SelectTrigger>
        <Options />
      </Select>
    </div>
  ),
}

export const Overview: Story = {
  render: () => (
    <div className="grid w-56 gap-3">
      <Select>
        <SelectTrigger aria-label="Placeholder">
          <SelectValue placeholder="Placeholder" />
        </SelectTrigger>
        <Options />
      </Select>
      <Select defaultValue="admin">
        <SelectTrigger aria-label="With value">
          <SelectValue />
        </SelectTrigger>
        <Options />
      </Select>
      <Select>
        <SelectTrigger aria-label="Invalid" aria-invalid>
          <SelectValue placeholder="Invalid" />
        </SelectTrigger>
        <Options />
      </Select>
      <Select disabled>
        <SelectTrigger aria-label="Disabled">
          <SelectValue placeholder="Disabled" />
        </SelectTrigger>
        <Options />
      </Select>
    </div>
  ),
}
