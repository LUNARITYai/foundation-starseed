import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar, AvatarFallback, AvatarImage } from './avatar'

import maya from '@/assets/avatars/person-1.webp'
import jonas from '@/assets/avatars/person-2.webp'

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
      <AvatarImage src={maya} alt="Maya Lind" />
      <AvatarFallback>ML</AvatarFallback>
    </Avatar>
  ),
}

export const Fallback: Story = {
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src="" alt="" />
      <AvatarFallback>ML</AvatarFallback>
    </Avatar>
  ),
}

export const Overview: Story = {
  render: () => (
    <div className="grid gap-4">
      {(['sm', 'default', 'lg'] as const).map((size) => (
        <div key={size} className="flex items-center gap-3">
          <Avatar size={size}>
            <AvatarImage src={maya} alt="Maya Lind" />
            <AvatarFallback>ML</AvatarFallback>
          </Avatar>
          <Avatar size={size}>
            <AvatarImage src={jonas} alt="Jonas Berg" />
            <AvatarFallback>JB</AvatarFallback>
          </Avatar>
          <Avatar size={size}>
            <AvatarFallback>KO</AvatarFallback>
          </Avatar>
        </div>
      ))}
    </div>
  ),
}
