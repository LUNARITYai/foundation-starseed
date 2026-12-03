import { Separator, Stack, Text } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Separator',
  source: 'ui/separator.tsx',
  group: 'Layout',
  summary: 'A hairline between groups of content, horizontal or vertical.',
  a11y: 'Decorative by default (role none). Pass `decorative={false}` to expose it as a separator.',
  examples: [
    {
      title: 'Horizontal',
      layout: 'stack',
      render: () => (
        <>
          <Text variant="small">Above</Text>
          <Separator />
          <Text variant="small">Below</Text>
        </>
      ),
    },
    {
      title: 'Vertical',
      render: () => (
        <Stack direction="row" gap={4} align="center" className="h-6">
          <Text variant="small">Docs</Text>
          <Separator orientation="vertical" />
          <Text variant="small">Source</Text>
          <Separator orientation="vertical" />
          <Text variant="small">Changelog</Text>
        </Stack>
      ),
    },
  ],
})
