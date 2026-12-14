import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from './command'

const meta = {
  title: 'Actions/Command',
  component: Command,
  tags: ['autodocs'],
} satisfies Meta<typeof Command>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Command label="Search actions" className="w-72 border border-border">
      <CommandInput placeholder="Type a command" />
      <CommandEmpty>No command found.</CommandEmpty>
      <CommandList label="Actions">
        <CommandGroup heading="Project">
          <CommandItem>New project</CommandItem>
          <CommandItem>Invite a teammate</CommandItem>
          <CommandItem disabled>Archive project</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Account">
          <CommandItem>Settings</CommandItem>
          <CommandItem>Sign out</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}
