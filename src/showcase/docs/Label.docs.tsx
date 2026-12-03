import { Input, Label } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Label',
  source: 'ui/label.tsx',
  group: 'Forms',
  summary:
    'The visible name of a control. Prefer Field, which pairs it for you; use Label directly for custom layouts.',
  a11y: 'Clicking the label focuses or toggles its control (htmlFor).',
  examples: [
    {
      title: 'Paired with an input',
      layout: 'stack',
      render: () => (
        <div className="grid gap-2">
          <Label htmlFor="docs-label-email">Email</Label>
          <Input
            id="docs-label-email"
            type="email"
            placeholder="you@example.com"
          />
        </div>
      ),
    },
  ],
})
