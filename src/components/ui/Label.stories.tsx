import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './checkbox'
import { Input } from './Input'
import { Label } from './label'

const meta = {
  title: 'Forms/Label',
  component: Label,
  tags: ['autodocs'],
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

const WithInput = () => (
  <div className="grid w-80 gap-2">
    <Label htmlFor="label-name">Name</Label>
    <Input id="label-name" placeholder="Ada Lovelace" />
  </div>
)

const WithCheckboxRow = () => (
  <div className="flex items-center gap-3">
    <Checkbox id="label-terms" />
    <Label htmlFor="label-terms">Accept terms</Label>
  </div>
)

const DisabledRow = () => (
  <div className="flex items-center gap-3">
    <Checkbox id="label-disabled" disabled />
    <Label htmlFor="label-disabled">Dims with its disabled control</Label>
  </div>
)

export const Default: Story = { render: () => <WithInput /> }
export const WithCheckbox: Story = { render: () => <WithCheckboxRow /> }
export const DisabledPeer: Story = { render: () => <DisabledRow /> }

export const Overview: Story = {
  render: () => (
    <div className="grid gap-6">
      <WithInput />
      <WithCheckboxRow />
      <DisabledRow />
    </div>
  ),
}
