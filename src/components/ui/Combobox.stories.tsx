import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Field } from '../form/Field'
import { Combobox } from './Combobox'

const frameworks = [
  { value: 'astro', label: 'Astro' },
  { value: 'next', label: 'Next.js' },
  { value: 'react-router', label: 'React Router' },
  { value: 'remix', label: 'Remix' },
  { value: 'sveltekit', label: 'SvelteKit' },
]

const meta = {
  title: 'Forms/Combobox',
  component: Combobox,
  tags: ['autodocs'],
  args: {
    options: frameworks,
    placeholder: 'Select a framework',
    searchPlaceholder: 'Search frameworks',
    emptyText: 'No framework found.',
    className: 'w-56',
    'aria-label': 'Framework',
  },
} satisfies Meta<typeof Combobox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithDefaultValue: Story = { args: { defaultValue: 'remix' } }

export const Disabled: Story = { args: { disabled: true } }

export const InField: Story = {
  render: (args) => (
    <Field
      label="Framework"
      hint="Used for new projects."
      error="Pick a framework."
      required
      className="w-56"
    >
      <Combobox {...args} aria-label={undefined} />
    </Field>
  ),
}

export const Open: Story = {
  args: { defaultValue: 'remix' },
  render: (args) => (
    <div className="h-80">
      <Combobox {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('combobox'))
    const popup = within(document.body)
    await expect(popup.getByRole('listbox')).toBeInTheDocument()
  },
}

export const NoMatches: Story = {
  render: Open.render,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('combobox'))
    await userEvent.keyboard('zzz')
    const popup = within(document.body)
    await expect(popup.getByRole('status')).toHaveTextContent(
      'No framework found.',
    )
  },
}
