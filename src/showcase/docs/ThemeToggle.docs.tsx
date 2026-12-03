import { ThemeToggle } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'ThemeToggle',
  source: 'ui/ThemeToggle.tsx',
  group: 'Actions',
  summary:
    'Switches between the light and dark theme by setting `data-theme` on <html>. The choice is remembered, and until one is made the system preference wins.',
  a11y: 'Its accessible name describes the action ("Switch to dark theme") and follows the current state.',
  examples: [
    {
      title: 'Default and outlined',
      render: () => (
        <>
          <ThemeToggle />
          <ThemeToggle variant="outline" />
        </>
      ),
    },
  ],
})
