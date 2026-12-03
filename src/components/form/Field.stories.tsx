import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field } from './Field'
import { Checkbox } from '../ui/checkbox'
import { Input } from '../ui/Input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { Switch } from '../ui/switch'
import { Textarea } from '../ui/textarea'

const meta = {
  title: 'Forms/Field',
  component: Field,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Project name',
    hint: 'Shown in the sidebar and in shared links.',
    children: <Input placeholder="Starseed" />,
  },
}

export const Required: Story = {
  args: {
    label: 'Email',
    required: true,
    children: <Input type="email" placeholder="you@example.com" />,
  },
}

export const WithError: Story = {
  args: {
    label: 'Email',
    required: true,
    hint: 'We only use this for receipts.',
    error: 'Enter a valid email address.',
    children: <Input type="email" defaultValue="not-an-email" />,
  },
}

export const WithTextarea: Story = {
  args: {
    label: 'Description',
    hint: 'Up to 200 characters.',
    children: <Textarea />,
  },
}

export const WithSelect: Story = {
  args: {
    label: 'Role',
    error: 'Choose a role.',
    children: (control) => (
      <Select>
        <SelectTrigger {...control}>
          <SelectValue placeholder="Select a role" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="admin">Admin</SelectItem>
          <SelectItem value="member">Member</SelectItem>
        </SelectContent>
      </Select>
    ),
  },
}

export const Horizontal: Story = {
  args: {
    label: 'Send me product updates',
    hint: 'About once a month.',
    orientation: 'horizontal',
    children: <Checkbox />,
  },
}

export const Overview: Story = {
  args: { label: 'Overview', children: <Input /> },
  render: () => (
    <div className="grid gap-6">
      <Field label="Project name" hint="Shown in the sidebar.">
        <Input placeholder="Starseed" />
      </Field>
      <Field label="Email" required error="Enter a valid email address.">
        <Input type="email" defaultValue="not-an-email" />
      </Field>
      <Field label="Description" hint="Up to 200 characters.">
        <Textarea />
      </Field>
      <Field label="Role">
        {(control) => (
          <Select>
            <SelectTrigger {...control}>
              <SelectValue placeholder="Select a role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="member">Member</SelectItem>
            </SelectContent>
          </Select>
        )}
      </Field>
      <Field
        label="Send me product updates"
        hint="About once a month."
        orientation="horizontal"
      >
        <Checkbox />
      </Field>
      <Field
        label="Public profile"
        orientation="horizontal"
        error="Required by your plan."
      >
        <Switch />
      </Field>
    </div>
  ),
}
