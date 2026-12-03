import type { Meta, StoryObj } from '@storybook/react-vite'
import { Label } from './label'
import { RadioGroup, RadioGroupItem } from './radio-group'

const meta = {
  title: 'Forms/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  args: { 'aria-label': 'Plan', defaultValue: 'pro' },
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

const options = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
  { value: 'team', label: 'Team' },
]

const render: Story['render'] = (args) => (
  <RadioGroup {...args}>
    {options.map((option) => (
      <div key={option.value} className="flex items-center gap-3">
        <RadioGroupItem value={option.value} id={`radio-${option.value}`} />
        <Label htmlFor={`radio-${option.value}`}>{option.label}</Label>
      </div>
    ))}
  </RadioGroup>
)

export const Default: Story = { render }

export const Disabled: Story = { render, args: { disabled: true } }

export const Horizontal: Story = {
  render: (args) => (
    <RadioGroup {...args} className="grid-flow-col justify-start gap-6">
      {options.map((option) => (
        <div key={option.value} className="flex items-center gap-3">
          <RadioGroupItem value={option.value} id={`h-${option.value}`} />
          <Label htmlFor={`h-${option.value}`}>{option.label}</Label>
        </div>
      ))}
    </RadioGroup>
  ),
}
