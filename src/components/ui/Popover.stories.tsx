import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'
import { Input } from './Input'
import { Label } from './label'
import { Popover, PopoverContent, PopoverTrigger } from './popover'

const meta = {
  title: 'Overlays/Popover',
  component: Popover,
  tags: ['autodocs'],
} satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent aria-label="Dimensions">
        <div className="grid gap-3">
          <p className="text-sm font-medium">Dimensions</p>
          <div className="grid gap-2">
            <Label htmlFor="pop-width">Width</Label>
            <Input id="pop-width" defaultValue="100%" />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  ),
}

export const Open: Story = {
  render: () => (
    <div className="flex h-56 items-start justify-center">
      <Popover defaultOpen>
        <PopoverTrigger asChild>
          <Button variant="outline">Open popover</Button>
        </PopoverTrigger>
        <PopoverContent aria-label="Details">
          Anchored to its trigger, dismissed with Escape or an outside click.
        </PopoverContent>
      </Popover>
    </div>
  ),
}
