import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from './Input'

const meta = {
  title: 'Forms/Input',
  component: Input,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { placeholder: 'Enter text...', 'aria-label': 'Text' },
}

export const WithValue: Story = {
  args: { defaultValue: 'Starseed', 'aria-label': 'Name' },
}

export const WithType: Story = {
  args: {
    type: 'email',
    placeholder: 'email@example.com',
    'aria-label': 'Email',
  },
}

export const Invalid: Story = {
  args: {
    defaultValue: 'not-an-email',
    'aria-invalid': true,
    'aria-label': 'Email',
  },
}

export const Disabled: Story = {
  args: { placeholder: 'Disabled', disabled: true, 'aria-label': 'Disabled' },
}

export const Overview: Story = {
  render: () => (
    <div className="grid gap-3">
      <Input placeholder="Placeholder" aria-label="Placeholder" />
      <Input defaultValue="With value" aria-label="With value" />
      <Input defaultValue="Invalid value" aria-invalid aria-label="Invalid" />
      <Input defaultValue="Disabled" disabled aria-label="Disabled" />
      <Input type="file" aria-label="File" />
    </div>
  ),
}
