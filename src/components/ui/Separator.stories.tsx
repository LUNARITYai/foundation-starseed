import type { Meta, StoryObj } from '@storybook/react-vite'
import { Separator } from './separator'

const meta = {
  title: 'Layout/Separator',
  component: Separator,
  tags: ['autodocs'],
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

const HorizontalExample = () => (
  <div className="w-72">
    <p className="text-sm font-medium">Foundation Starseed</p>
    <p className="text-sm text-muted-foreground">Token-driven components.</p>
    <Separator className="my-4" />
    <p className="text-sm">Below the line.</p>
  </div>
)

const VerticalExample = () => (
  <div className="flex h-5 items-center gap-4 text-sm">
    <span>Docs</span>
    <Separator orientation="vertical" />
    <span>Tokens</span>
    <Separator orientation="vertical" />
    <span>Source</span>
  </div>
)

export const Horizontal: Story = { render: () => <HorizontalExample /> }
export const Vertical: Story = { render: () => <VerticalExample /> }

export const Overview: Story = {
  render: () => (
    <div className="grid gap-6">
      <HorizontalExample />
      <VerticalExample />
    </div>
  ),
}
