import { Heading } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Heading',
  source: 'ui/Heading.tsx',
  group: 'Typography',
  summary:
    'Headlines on the token type scale. The element and the visual size are separate props, so the document outline stays correct while the look fits the layout.',
  a11y: 'Renders a real h1–h6. Choose the element for the outline, the size for the look; never skip levels to get a smaller heading.',
  examples: [
    {
      title: 'Sizes',
      layout: 'fill',
      render: () => (
        <>
          <Heading as="h4" size="display">
            Display
          </Heading>
          <Heading as="h4" size="h1">
            Heading one
          </Heading>
          <Heading as="h4" size="h2">
            Heading two
          </Heading>
          <Heading as="h4" size="h3">
            Heading three
          </Heading>
          <Heading as="h4" size="h4">
            Heading four
          </Heading>
          <Heading as="h4" size="h5">
            Heading five
          </Heading>
        </>
      ),
    },
    {
      title: 'Element versus look',
      description:
        'Same outline level, different size: pick the element for the outline and the size for the look.',
      layout: 'fill',
      render: () => (
        <>
          <Heading as="h4" size="h5">
            An h4 that looks like an h5
          </Heading>
          <Heading as="h4" size="h2">
            An h4 that looks like an h2
          </Heading>
        </>
      ),
    },
  ],
})
