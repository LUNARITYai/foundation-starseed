import type { Meta, StoryObj } from '@storybook/react-vite'
import { Progress } from './Progress'

const meta = {
  title: 'Feedback/Progress',
  component: Progress,
  tags: ['autodocs'],
  args: { value: 60, 'aria-label': 'Upload progress' },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100 } },
    variant: {
      control: 'select',
      options: ['default', 'success', 'destructive'],
    },
  },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Empty: Story = { args: { value: 0 } }

export const Complete: Story = { args: { value: 100 } }

export const Indeterminate: Story = {
  args: { value: null, 'aria-label': 'Loading' },
}

export const Success: Story = {
  args: { value: 100, variant: 'success', 'aria-label': 'Upload complete' },
  render: (args) => (
    <div className="grid gap-1.5">
      <Progress {...args} />
      <p className="text-sm text-muted-foreground">Upload complete</p>
    </div>
  ),
}

export const Failed: Story = {
  args: { value: 60, variant: 'destructive', 'aria-label': 'Upload failed' },
  render: (args) => (
    <div className="grid gap-1.5">
      <Progress {...args} />
      <p className="text-sm text-muted-foreground">Upload failed at 60%</p>
    </div>
  ),
}
