import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './tooltip'

const meta = {
  title: 'Overlays/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover me</Button>
      </TooltipTrigger>
      <TooltipContent>Tooltip content</TooltipContent>
    </Tooltip>
  ),
}

export const Open: Story = {
  render: () => (
    <div className="flex h-24 items-end">
      <Tooltip open>
        <TooltipTrigger asChild>
          <Button variant="outline">Always open</Button>
        </TooltipTrigger>
        <TooltipContent side="top">Copy token name</TooltipContent>
      </Tooltip>
    </div>
  ),
}

export const Placements: Story = {
  render: () => (
    <div className="flex gap-3">
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger asChild>
            <Button variant="outline">{side}</Button>
          </TooltipTrigger>
          <TooltipContent side={side}>Appears on {side}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
}

export const Overview: Story = {
  render: Open.render,
}
