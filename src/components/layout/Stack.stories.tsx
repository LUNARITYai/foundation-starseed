import type { Meta, StoryObj } from '@storybook/react-vite'
import { Stack } from './Stack'

const meta = {
  title: 'Layout/Stack',
  component: Stack,
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'select', options: ['row', 'column'] },
    gap: {
      control: 'select',
      options: [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24],
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end', 'stretch'],
    },
    justify: {
      control: 'select',
      options: ['start', 'center', 'end', 'between'],
    },
    wrap: { control: 'boolean' },
  },
} satisfies Meta<typeof Stack>

export default meta
type Story = StoryObj<typeof meta>

const Box = ({ children }: { children: string }) => (
  <div className="rounded-md border border-border bg-muted px-4 py-2 text-sm">
    {children}
  </div>
)

const VerticalExample = () => (
  <Stack gap={4}>
    <Box>Item 1</Box>
    <Box>Item 2</Box>
    <Box>Item 3</Box>
  </Stack>
)

const HorizontalExample = () => (
  <Stack direction="row" gap={4}>
    <Box>Item 1</Box>
    <Box>Item 2</Box>
    <Box>Item 3</Box>
  </Stack>
)

const WrappingExample = () => (
  <Stack direction="row" gap={3} wrap className="max-w-xs">
    {Array.from({ length: 8 }, (_, i) => (
      <Box key={i}>{`Tag ${i + 1}`}</Box>
    ))}
  </Stack>
)

const LargeGapsExample = () => (
  <Stack gap={12}>
    <Box>gap 12</Box>
    <Box>gap 12</Box>
    <Box>gap 12</Box>
  </Stack>
)

const AlignmentExample = () => (
  <Stack direction="row" gap={4} justify="between" align="center">
    <Box>start</Box>
    <div className="rounded-md border border-border bg-muted px-4 py-8 text-sm">
      center, taller
    </div>
    <Box>end</Box>
  </Stack>
)

export const Vertical: Story = { render: () => <VerticalExample /> }
export const Horizontal: Story = { render: () => <HorizontalExample /> }
export const Wrapping: Story = { render: () => <WrappingExample /> }
export const LargeGaps: Story = { render: () => <LargeGapsExample /> }
export const Alignment: Story = { render: () => <AlignmentExample /> }

export const Overview: Story = {
  render: () => (
    <Stack gap={10}>
      <VerticalExample />
      <HorizontalExample />
      <WrappingExample />
      <LargeGapsExample />
      <AlignmentExample />
    </Stack>
  ),
}
