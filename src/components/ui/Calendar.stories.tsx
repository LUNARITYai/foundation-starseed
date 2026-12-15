import type { Meta, StoryObj } from '@storybook/react-vite'
import { Calendar } from './calendar'

const month = new Date(2026, 11, 1)

const meta = {
  title: 'Forms/Calendar',
  component: Calendar,
  tags: ['autodocs'],
} satisfies Meta<typeof Calendar>

export default meta
type Story = StoryObj<typeof meta>

export const Single: Story = {
  render: () => (
    <Calendar
      mode="single"
      defaultMonth={month}
      today={new Date(2026, 11, 14)}
      selected={new Date(2026, 11, 18)}
    />
  ),
}

export const Range: Story = {
  render: () => (
    <Calendar
      mode="range"
      defaultMonth={month}
      today={new Date(2026, 11, 14)}
      selected={{ from: new Date(2026, 11, 8), to: new Date(2026, 11, 17) }}
    />
  ),
}

export const Polish: Story = {
  render: () => <Calendar mode="single" locale="pl-PL" defaultMonth={month} />,
}

export const DisabledDays: Story = {
  render: () => (
    <Calendar
      mode="single"
      defaultMonth={month}
      disabled={{ dayOfWeek: [0, 6] }}
    />
  ),
}
