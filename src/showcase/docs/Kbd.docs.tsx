import { Kbd, Text } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Kbd',
  source: 'ui/Kbd.tsx',
  group: 'Typography',
  summary: 'A keyboard key or shortcut, set in mono on a hairline key cap.',
  a11y: 'Renders a semantic kbd element.',
  examples: [
    {
      title: 'Keys',
      render: () => (
        <>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
          <Kbd>Esc</Kbd>
          <Kbd>Shift</Kbd>
        </>
      ),
    },
    {
      title: 'In a sentence',
      render: () => (
        <Text variant="small">
          Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search.
        </Text>
      ),
    },
  ],
})
