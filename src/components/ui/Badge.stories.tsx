import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './Badge'

const variants = [
  'default',
  'secondary',
  'outline',
  'destructive',
  'success',
  'warning',
  'info',
] as const

const meta = {
  title: 'Data display/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: variants },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { children: 'Badge' },
}

export const Secondary: Story = {
  args: { children: 'Secondary', variant: 'secondary' },
}

export const Outline: Story = {
  args: { children: 'Outline', variant: 'outline' },
}

export const Destructive: Story = {
  args: { children: 'Error', variant: 'destructive' },
}

export const Success: Story = {
  args: { children: 'Active', variant: 'success' },
}

export const Warning: Story = {
  args: { children: 'Pending', variant: 'warning' },
}

export const Info: Story = {
  args: { children: 'Beta', variant: 'info' },
}

export const Overview: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Badge key={variant} variant={variant}>
          {variant}
        </Badge>
      ))}
    </div>
  ),
}
