import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar, AvatarFallback, AvatarImage } from './avatar'

import amara from '@/assets/avatars/joecalih.webp'
import noah from '@/assets/avatars/mishaal-zahed.webp'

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
      <AvatarImage src={amara} alt="Amara Osei" />
      <AvatarFallback>AO</AvatarFallback>
    </Avatar>
  ),
}

export const Fallback: Story = {
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src="" alt="" />
      <AvatarFallback>AO</AvatarFallback>
    </Avatar>
  ),
}

export const Overview: Story = {
  render: () => (
    <div className="grid gap-4">
      {(['sm', 'default', 'lg'] as const).map((size) => (
        <div key={size} className="flex items-center gap-3">
          <Avatar size={size}>
            <AvatarImage src={amara} alt="Amara Osei" />
            <AvatarFallback>AO</AvatarFallback>
          </Avatar>
          <Avatar size={size}>
            <AvatarImage src={noah} alt="Noah Reyes" />
            <AvatarFallback>NR</AvatarFallback>
          </Avatar>
          <Avatar size={size}>
            <AvatarFallback>KO</AvatarFallback>
          </Avatar>
        </div>
      ))}
    </div>
  ),
}
