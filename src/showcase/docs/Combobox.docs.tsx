import { useState } from 'react'
import { Combobox, Field } from '@/components'
import { defineDoc } from '../registry/types'

const frameworks = [
  { value: 'astro', label: 'Astro' },
  { value: 'next', label: 'Next.js' },
  { value: 'remix', label: 'Remix' },
]

const cities = [
  { value: 'gdn', label: 'Gdańsk' },
  { value: 'krk', label: 'Kraków' },
  { value: 'waw', label: 'Warsaw' },
]

// Stands in for a server search.
function CitySearch() {
  const [query, setQuery] = useState('')
  return (
    <Combobox
      aria-label="City"
      placeholder="Find a city"
      shouldFilter={false}
      options={cities.filter((city) =>
        city.label.toLowerCase().startsWith(query.toLowerCase()),
      )}
      onSearchChange={setQuery}
    />
  )
}

export default defineDoc({
  name: 'Combobox',
  source: 'ui/Combobox.tsx',
  group: 'Forms',
  summary:
    'Choose one option from a long list by typing to filter it. Use Select when the list is short enough to scan.',
  a11y: 'Enter or an arrow key opens it, typing filters, arrow keys move, Enter picks and Escape closes. Name it with Field, a Label or aria-label.',
  examples: [
    {
      title: 'Default',
      layout: 'stack',
      render: () => (
        <Combobox
          aria-label="Framework"
          placeholder="Select a framework"
          options={frameworks}
        />
      ),
    },
    {
      title: 'Inside a field',
      layout: 'stack',
      render: () => (
        <Field label="Framework" hint="Used for new projects.">
          <Combobox options={frameworks} defaultValue="astro" />
        </Field>
      ),
    },
    {
      title: 'Filtered outside',
      description:
        'Turn off filtering to search on a server: follow the search text and pass in the matching options.',
      layout: 'stack',
      code: `const [query, setQuery] = useState('')
const cities = useCities(query)

<Combobox
  aria-label="City"
  placeholder="Find a city"
  shouldFilter={false}
  options={cities}
  onSearchChange={setQuery}
/>`,
      render: () => <CitySearch />,
    },
  ],
})
