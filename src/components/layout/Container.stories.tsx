import type { Meta, StoryObj } from '@storybook/react-vite'
import { Container } from './Container'

const meta = {
  title: 'Layout/Container',
  component: Container,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: {
    maxWidth: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', '2xl', 'full'],
    },
  },
} satisfies Meta<typeof Container>

export default meta
type Story = StoryObj<typeof meta>

const Content = () => (
  <div className="rounded-sm border border-dashed border-border-strong bg-muted p-4 text-sm">
    Content is centered and capped at the chosen width.
  </div>
)

export const Default: Story = {
  render: (args) => (
    <Container {...args} className="py-6">
      <Content />
    </Container>
  ),
}

export const MaxWidths: Story = {
  render: () => (
    <div className="grid gap-4 py-6">
      {(['sm', 'md', 'lg', 'xl'] as const).map((maxWidth) => (
        <Container key={maxWidth} maxWidth={maxWidth}>
          <div className="rounded-sm border border-dashed border-border-strong bg-muted p-3 font-mono text-xs uppercase tracking-label">
            {maxWidth}
          </div>
        </Container>
      ))}
    </div>
  ),
}
