import { Textarea } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Textarea',
  source: 'ui/textarea.tsx',
  group: 'Forms',
  summary: 'Multi-line text entry on the same surface as Input.',
  a11y: 'Needs an accessible name, like any form control.',
  examples: [
    {
      title: 'States',
      layout: 'stack',
      render: () => (
        <>
          <Textarea placeholder="Tell us more" aria-label="Default" />
          <Textarea
            defaultValue="Something is wrong here"
            aria-invalid
            aria-label="Invalid"
          />
          <Textarea
            defaultValue="Read only for now"
            disabled
            aria-label="Disabled"
          />
        </>
      ),
    },
  ],
})
