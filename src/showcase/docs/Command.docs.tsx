import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Command',
  source: 'ui/command.tsx',
  group: 'Actions',
  summary:
    'A searchable list of actions, the building block for command palettes and the Combobox.',
  a11y: 'Focus stays in the search box while arrow keys move through the list and Enter runs the active item. Give Command a label.',
  examples: [
    {
      title: 'Grouped actions',
      description:
        'Inline, a defaultValue that matches no item keeps the page from scrolling to the highlight on load. Leave it out inside a dialog or popover.',
      layout: 'stack',
      render: () => (
        <Command
          label="Search actions"
          defaultValue="none"
          className="border border-border"
        >
          <CommandInput placeholder="Type a command" />
          <CommandEmpty>No command found.</CommandEmpty>
          <CommandList label="Actions">
            <CommandGroup heading="Project">
              <CommandItem>New project</CommandItem>
              <CommandItem>Invite a teammate</CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Account">
              <CommandItem>Settings</CommandItem>
              <CommandItem>Sign out</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      ),
    },
  ],
})
