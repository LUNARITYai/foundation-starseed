import { Container, Text } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Container',
  source: 'layout/Container.tsx',
  group: 'Layout',
  summary:
    'Centers content and caps its width. Pick the narrowest max width that suits the content: readable text wants `md`, app shells want `xl` or wider.',
  examples: [
    {
      title: 'Max widths',
      layout: 'fill',
      render: () => (
        <>
          <Container
            maxWidth="sm"
            className="border border-dashed border-border-strong py-2"
          >
            <Text variant="label">sm</Text>
          </Container>
          <Container
            maxWidth="md"
            className="border border-dashed border-border-strong py-2"
          >
            <Text variant="label">md</Text>
          </Container>
          <Container
            maxWidth="lg"
            className="border border-dashed border-border-strong py-2"
          >
            <Text variant="label">lg</Text>
          </Container>
        </>
      ),
    },
  ],
})
