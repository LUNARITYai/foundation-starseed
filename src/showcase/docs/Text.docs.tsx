import { Text } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Text',
  source: 'ui/Text.tsx',
  group: 'Typography',
  summary:
    'Body copy in five roles. The label role is the small uppercase mono style that carries the editorial feel: eyebrows, metadata, token names.',
  examples: [
    {
      title: 'Roles',
      layout: 'fill',
      render: () => (
        <>
          <Text variant="label">Label · eyebrow</Text>
          <Text variant="lead">Lead frames the page under a headline.</Text>
          <Text>Body is the default reading size.</Text>
          <Text variant="small">Small is for dense interface text.</Text>
          <Text variant="caption">Caption is for footnotes.</Text>
        </>
      ),
    },
    {
      title: 'Tone',
      layout: 'fill',
      render: () => (
        <>
          <Text>Default tone, full contrast.</Text>
          <Text tone="muted">Muted tone for secondary information.</Text>
        </>
      ),
    },
  ],
})
