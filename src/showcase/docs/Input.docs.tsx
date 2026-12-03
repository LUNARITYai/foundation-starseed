import { Input } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Input',
  source: 'ui/Input.tsx',
  group: 'Forms',
  summary:
    'Single-line text entry. Every field control shares one surface: 40px tall, a visible border, the accent focus ring.',
  a11y: 'Always give it a name: wrap it in Field, or add a Label or aria-label.',
  examples: [
    {
      title: 'States',
      layout: 'stack',
      render: () => (
        <>
          <Input placeholder="Placeholder" aria-label="Default" />
          <Input defaultValue="Filled value" aria-label="Filled" />
          <Input
            defaultValue="Invalid value"
            aria-invalid
            aria-label="Invalid"
          />
          <Input defaultValue="Disabled" disabled aria-label="Disabled" />
        </>
      ),
    },
    {
      title: 'Types',
      layout: 'stack',
      render: () => (
        <>
          <Input
            type="email"
            placeholder="you@example.com"
            aria-label="Email"
          />
          <Input type="password" defaultValue="secret" aria-label="Password" />
          <Input type="search" placeholder="Search" aria-label="Search" />
        </>
      ),
    },
  ],
})
