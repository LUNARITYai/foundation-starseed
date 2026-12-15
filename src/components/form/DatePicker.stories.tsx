import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, userEvent, within } from 'storybook/test'
import { DatePicker } from './DatePicker'
import { Field } from './Field'

const range = { from: new Date(2026, 11, 8), to: new Date(2026, 11, 17) }

const meta = {
  title: 'Forms/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DatePicker>

export default meta
// Untyped args: the single/range union leaves Storybook with none to infer.
type Story = StoryObj

export const Single: Story = {
  render: () => (
    <Field label="Due date">
      <DatePicker defaultValue={new Date(2026, 11, 18)} />
    </Field>
  ),
}

export const Range: Story = {
  render: () => (
    <Field label="Period">
      <DatePicker mode="range" defaultValue={range} />
    </Field>
  ),
}

export const WithError: Story = {
  render: () => (
    <Field label="Start date" error="Choose a start date.">
      <DatePicker />
    </Field>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Field label="Locked">
      <DatePicker disabled />
    </Field>
  ),
}

export const Open: Story = {
  ...Range,
  decorators: [
    (Story) => (
      <div className="h-96">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('combobox'))
    await expect(await screen.findByRole('dialog')).toBeVisible()
  },
}
