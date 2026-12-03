import type { Meta, StoryObj } from '@storybook/react-vite'
import { Textarea } from './textarea'

const meta = {
  title: 'Forms/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { placeholder: 'Write a message...', 'aria-label': 'Message' },
}

export const Invalid: Story = {
  args: {
    defaultValue: 'Too short',
    'aria-invalid': true,
    'aria-label': 'Message',
  },
}

export const Disabled: Story = {
  args: { placeholder: 'Disabled', disabled: true, 'aria-label': 'Message' },
}

export const Overview: Story = {
  render: () => (
    <div className="grid gap-3">
      <Textarea placeholder="Placeholder" aria-label="Placeholder" />
      <Textarea defaultValue="With value" aria-label="With value" />
      <Textarea defaultValue="Invalid" aria-invalid aria-label="Invalid" />
      <Textarea defaultValue="Disabled" disabled aria-label="Disabled" />
    </div>
  ),
}
