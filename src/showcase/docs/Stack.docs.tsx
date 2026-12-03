import { Badge, Stack } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Stack',
  source: 'layout/Stack.tsx',
  group: 'Layout',
  summary:
    'One-dimensional layout with gaps from the spacing scale. Reach for it before writing flex utilities by hand.',
  examples: [
    {
      title: 'Row',
      render: () => (
        <Stack direction="row" gap={2}>
          <Badge variant="secondary">One</Badge>
          <Badge variant="secondary">Two</Badge>
          <Badge variant="secondary">Three</Badge>
        </Stack>
      ),
    },
    {
      title: 'Column',
      render: () => (
        <Stack gap={2} align="start">
          <Badge variant="secondary">One</Badge>
          <Badge variant="secondary">Two</Badge>
          <Badge variant="secondary">Three</Badge>
        </Stack>
      ),
    },
    {
      title: 'Space between, wrapping',
      layout: 'fill',
      render: () => (
        <Stack direction="row" gap={2} justify="between" wrap>
          <Badge variant="outline">Left</Badge>
          <Badge variant="outline">Middle</Badge>
          <Badge variant="outline">Right</Badge>
        </Stack>
      ),
    },
  ],
})
