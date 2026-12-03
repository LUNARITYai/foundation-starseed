import type { Meta, StoryObj } from '@storybook/react-vite'
import { Skeleton } from './skeleton'

const meta = {
  title: 'Data display/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

export const Line: Story = {
  args: { className: 'h-4 w-64' },
}

const RowExample = () => (
  <div className="flex items-center gap-3" aria-busy="true">
    <Skeleton className="size-10 rounded-full" />
    <div className="grid gap-2">
      <Skeleton className="h-4 w-48" />
      <Skeleton className="h-3 w-32" />
    </div>
  </div>
)

const CardExample = () => (
  <div className="grid w-72 gap-3" aria-busy="true">
    <Skeleton className="h-32 w-full" />
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-4 w-1/2" />
  </div>
)

export const Row: Story = { render: () => <RowExample /> }
export const Card: Story = { render: () => <CardExample /> }

export const Overview: Story = {
  render: () => (
    <div className="grid gap-8">
      <Skeleton className="h-4 w-64" />
      <RowExample />
      <CardExample />
    </div>
  ),
}
