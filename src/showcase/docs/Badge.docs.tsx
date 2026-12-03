import { Badge } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Badge',
  source: 'ui/Badge.tsx',
  group: 'Data display',
  summary:
    'A short status or category label in small mono caps. Status variants are outlined, not filled: color is a border and text, never a large surface.',
  a11y: 'Color is never the only signal: keep a text label inside the badge.',
  examples: [
    {
      title: 'Neutral',
      render: () => (
        <>
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </>
      ),
    },
    {
      title: 'Status',
      render: () => (
        <>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="info">Info</Badge>
        </>
      ),
    },
  ],
})
