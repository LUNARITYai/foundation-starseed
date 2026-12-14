import { Bold, Italic, Underline } from 'lucide-react'
import { ToggleGroup, ToggleGroupItem } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'ToggleGroup',
  source: 'ui/toggle-group.tsx',
  group: 'Forms',
  summary:
    'A joined row of toggles for view switches (`single`) and formatting (`multiple`). Pressing the pressed item in `single` mode clears the value; control it and ignore the empty string if one must stay selected.',
  a11y: 'One tab stop for the group; arrow keys move between items, Space and Enter toggle. `single` exposes radios, `multiple` exposes pressed buttons. Name the group, and name icon-only items.',
  icons: ['Bold', 'Italic', 'Underline'],
  examples: [
    {
      title: 'Single',
      render: () => (
        <ToggleGroup type="single" defaultValue="list" aria-label="View">
          <ToggleGroupItem value="list">List</ToggleGroupItem>
          <ToggleGroupItem value="board">Board</ToggleGroupItem>
          <ToggleGroupItem value="calendar">Calendar</ToggleGroupItem>
        </ToggleGroup>
      ),
    },
    {
      title: 'Multiple, with icons',
      render: () => (
        <ToggleGroup
          type="multiple"
          size="icon"
          defaultValue={['bold']}
          aria-label="Formatting"
        >
          <ToggleGroupItem value="bold" aria-label="Bold">
            <Bold aria-hidden />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic">
            <Italic aria-hidden />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline">
            <Underline aria-hidden />
          </ToggleGroupItem>
        </ToggleGroup>
      ),
    },
    {
      title: 'Sizes',
      layout: 'stack',
      render: () => (
        <>
          <ToggleGroup
            type="single"
            size="sm"
            defaultValue="day"
            aria-label="Small range"
          >
            <ToggleGroupItem value="day">Day</ToggleGroupItem>
            <ToggleGroupItem value="week">Week</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup
            type="single"
            size="lg"
            defaultValue="day"
            aria-label="Large range"
          >
            <ToggleGroupItem value="day">Day</ToggleGroupItem>
            <ToggleGroupItem value="week">Week</ToggleGroupItem>
          </ToggleGroup>
        </>
      ),
    },
    {
      title: 'Disabled',
      render: () => (
        <ToggleGroup
          type="single"
          disabled
          defaultValue="list"
          aria-label="Locked view"
        >
          <ToggleGroupItem value="list">List</ToggleGroupItem>
          <ToggleGroupItem value="board">Board</ToggleGroupItem>
        </ToggleGroup>
      ),
    },
  ],
})
