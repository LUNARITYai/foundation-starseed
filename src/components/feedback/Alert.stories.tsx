import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert, AlertTitle, AlertDescription } from './Alert'

const variants = [
  'default',
  'info',
  'success',
  'warning',
  'destructive',
] as const

const meta = {
  title: 'Feedback/Alert',
  component: Alert,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: variants },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

const copy = {
  default: ['Heads up', 'Tokens rebuild automatically before dev and build.'],
  info: ['New theme available', 'A dark theme ships alongside the light one.'],
  success: ['Tokens built', '212 tokens written to tokens/build.'],
  warning: ['Contrast is low', 'Accent text on white falls under 4.5:1.'],
  destructive: [
    'Build failed',
    'Style Dictionary could not resolve a reference.',
  ],
} as const

const render = (variant: (typeof variants)[number]) => (
  <Alert variant={variant}>
    <AlertTitle>{copy[variant][0]}</AlertTitle>
    <AlertDescription>{copy[variant][1]}</AlertDescription>
  </Alert>
)

export const Default: Story = { render: () => render('default') }
export const Info: Story = { render: () => render('info') }
export const Success: Story = { render: () => render('success') }
export const Warning: Story = { render: () => render('warning') }
export const Destructive: Story = { render: () => render('destructive') }

export const TitleOnly: Story = {
  render: () => (
    <Alert variant="info">
      <AlertTitle>Saved just now</AlertTitle>
    </Alert>
  ),
}

export const WithoutIcon: Story = {
  render: () => (
    <Alert icon={null}>
      <AlertTitle>No icon</AlertTitle>
      <AlertDescription>Pass icon={'{null}'} to hide it.</AlertDescription>
    </Alert>
  ),
}

export const Overview: Story = {
  render: () => (
    <div className="grid gap-3">
      {variants.map((variant) => render(variant))}
    </div>
  ),
}
