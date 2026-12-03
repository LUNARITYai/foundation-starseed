import type { Meta, StoryObj } from '@storybook/react-vite'
import { Text } from './Text'

const meta = {
  title: 'Typography/Text',
  component: Text,
  tags: ['autodocs'],
  args: {
    children: 'Tokens turn design decisions into code that cannot drift.',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['lead', 'body', 'small', 'caption', 'label'],
    },
    tone: { control: 'select', options: ['default', 'muted'] },
    as: { control: 'select', options: ['p', 'span', 'div'] },
  },
} satisfies Meta<typeof Text>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Roles: Story = {
  render: () => (
    <div className="grid max-w-prose gap-4">
      <Text variant="label">Label · eyebrow, metadata</Text>
      <Text variant="lead">
        Lead — one sentence that frames the page under a headline.
      </Text>
      <Text>
        Body — the default reading size for paragraphs and descriptions.
      </Text>
      <Text variant="small">
        Small — dense UI such as table cells and hints.
      </Text>
      <Text variant="caption">Caption — footnotes and secondary metadata.</Text>
    </div>
  ),
}

export const Muted: Story = { args: { tone: 'muted' } }
