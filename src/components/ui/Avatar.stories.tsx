import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar, AvatarFallback, AvatarImage } from './avatar'

// Inline SVG so the story does not depend on the network.
const image =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><rect width='40' height='40' fill='%23737373'/><circle cx='20' cy='16' r='7' fill='%23fafafa'/><path d='M6 40c2-9 8-13 14-13s12 4 14 13z' fill='%23fafafa'/></svg>"

const meta = {
  title: 'Data display/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: { size: { control: 'select', options: ['sm', 'default', 'lg'] } },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const WithImage: Story = {
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src={image} alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  ),
}

export const Fallback: Story = {
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src="" alt="" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  ),
}

export const Overview: Story = {
  render: () => (
    <div className="grid gap-4">
      {(['sm', 'default', 'lg'] as const).map((size) => (
        <div key={size} className="flex items-center gap-3">
          <Avatar size={size}>
            <AvatarImage src={image} alt="Ada Lovelace" />
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
          <Avatar size={size}>
            <AvatarFallback>GH</AvatarFallback>
          </Avatar>
          <Avatar size={size}>
            <AvatarFallback>KO</AvatarFallback>
          </Avatar>
        </div>
      ))}
    </div>
  ),
}
