import type { Meta, StoryObj } from '@storybook/react-vite'
import { Heading } from './Heading'

const meta = {
  title: 'Typography/Heading',
  component: Heading,
  tags: ['autodocs'],
  args: { children: 'Design is how it works' },
  argTypes: {
    as: { control: 'select', options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] },
    size: {
      control: 'select',
      options: ['display', 'h1', 'h2', 'h3', 'h4', 'h5'],
    },
  },
} satisfies Meta<typeof Heading>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Display: Story = { args: { as: 'h1', size: 'display' } }

export const Scale: Story = {
  render: () => (
    <div className="grid gap-6">
      {(['display', 'h1', 'h2', 'h3', 'h4', 'h5'] as const).map((size) => (
        <Heading key={size} as={size === 'display' ? 'h1' : size} size={size}>
          {size} — Design is how it works
        </Heading>
      ))}
    </div>
  ),
}

/** The element and the look are independent: keep the outline, change the size. */
export const SemanticVsVisual: Story = {
  render: () => (
    <div className="grid gap-4">
      <Heading as="h2" size="h4">
        An h2 that looks like an h4
      </Heading>
      <Heading as="h3" size="h1">
        An h3 that looks like an h1
      </Heading>
    </div>
  ),
}
