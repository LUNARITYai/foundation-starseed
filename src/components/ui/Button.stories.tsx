import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowRight, Plus } from 'lucide-react'
import { Button } from './Button'

const variants = [
  'default',
  'accent',
  'secondary',
  'outline',
  'ghost',
  'destructive',
  'link',
] as const

const meta = {
  title: 'Actions/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: variants },
    size: { control: 'select', options: ['sm', 'default', 'lg', 'icon'] },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { children: 'Button', variant: 'default' },
}

export const Accent: Story = {
  args: { children: 'Get started', variant: 'accent' },
}

export const Secondary: Story = {
  args: { children: 'Secondary', variant: 'secondary' },
}

export const Outline: Story = {
  args: { children: 'Outline', variant: 'outline' },
}

export const Ghost: Story = {
  args: { children: 'Ghost', variant: 'ghost' },
}

export const Destructive: Story = {
  args: { children: 'Delete', variant: 'destructive' },
}

export const Link: Story = {
  args: { children: 'Link', variant: 'link' },
}

export const Small: Story = {
  args: { children: 'Small', size: 'sm' },
}

export const Large: Story = {
  args: { children: 'Large', size: 'lg' },
}

export const Icon: Story = {
  args: {
    size: 'icon',
    variant: 'outline',
    'aria-label': 'Add',
    children: <Plus />,
  },
}

export const WithIcon: Story = {
  args: {
    children: (
      <>
        Continue <ArrowRight />
      </>
    ),
  },
}

export const Loading: Story = {
  args: { children: 'Saving', loading: true },
}

export const Disabled: Story = {
  args: { children: 'Disabled', disabled: true },
}

/** Every variant in every state, for checking the family at a glance. */
export const Overview: Story = {
  render: () => (
    <div className="grid gap-6">
      {(['sm', 'default', 'lg'] as const).map((size) => (
        <div key={size} className="flex flex-wrap items-center gap-3">
          {variants.map((variant) => (
            <Button key={variant} variant={variant} size={size}>
              {variant}
            </Button>
          ))}
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-3">
        {variants.map((variant) => (
          <Button key={variant} variant={variant} disabled>
            {variant}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {variants.slice(0, 6).map((variant) => (
          <Button key={variant} variant={variant} loading>
            Saving
          </Button>
        ))}
        <Button size="icon" variant="outline" aria-label="Add">
          <Plus />
        </Button>
        <Button size="icon" loading aria-label="Saving" />
      </div>
    </div>
  ),
}

export const BrokenA11y: Story = {
  render: () => (
    <Button size="icon">
      <Plus />
    </Button>
  ),
}
