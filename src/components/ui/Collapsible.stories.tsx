import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './collapsible'

const meta = {
  title: 'Data display/Collapsible',
  component: Collapsible,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Collapsible className="space-y-2" {...args}>
      <CollapsibleTrigger>Show advanced settings</CollapsibleTrigger>
      <CollapsibleContent>
        <p className="text-muted-foreground">
          Retries, timeouts and cache rules live here.
        </p>
      </CollapsibleContent>
    </Collapsible>
  ),
} satisfies Meta<typeof Collapsible>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const OpenByDefault: Story = { args: { defaultOpen: true } }
export const Disabled: Story = { args: { disabled: true } }
