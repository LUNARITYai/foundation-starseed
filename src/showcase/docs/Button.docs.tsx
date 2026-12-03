import { ArrowRight, Plus } from 'lucide-react'
import { Button } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Button',
  source: 'ui/Button.tsx',
  group: 'Actions',
  summary:
    'Primary is ink, not a hue. The accent variant is for the single call to action in a view; use it once.',
  a11y: 'A native button: Enter and Space activate it. `loading` sets aria-busy and disables it. With `asChild` it styles a link and keeps link semantics.',
  icons: ['ArrowRight', 'Plus'],
  examples: [
    {
      title: 'Variants',
      render: () => (
        <>
          <Button>Primary</Button>
          <Button variant="accent">Accent</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </>
      ),
    },
    {
      title: 'Sizes',
      render: () => (
        <>
          <Button size="sm">Small</Button>
          <Button>Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" aria-label="Add">
            <Plus aria-hidden />
          </Button>
        </>
      ),
    },
    {
      title: 'States',
      render: () => (
        <>
          <Button loading>Saving</Button>
          <Button disabled>Disabled</Button>
          <Button variant="outline" disabled>
            Disabled
          </Button>
        </>
      ),
    },
    {
      title: 'With an icon, and as a link',
      render: () => (
        <>
          <Button>
            <Plus aria-hidden />
            New project
          </Button>
          <Button asChild variant="outline">
            <a href="#/tokens">
              Browse tokens
              <ArrowRight aria-hidden />
            </a>
          </Button>
        </>
      ),
    },
  ],
})
