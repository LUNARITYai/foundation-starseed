import { Button, toast } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Toast',
  source: 'ui/sonner.tsx',
  group: 'Feedback',
  imports: ['Toaster', 'toast'],
  summary:
    'Short-lived confirmation that does not block. Mount <Toaster /> once near the root, then call `toast` from anywhere. Toasts float, so they are one of the few things that carry a shadow.',
  a11y: 'Toasts are announced politely by a live region and can be dismissed with the close button.',
  examples: [
    {
      title: 'Types',
      code: `import { Toaster, toast } from '@/components'

// Once, near the root of the app:
<Toaster />

// Anywhere:
toast('Event created')
toast.success('Saved', { description: 'Your changes are live.' })
toast.error('Could not save', { description: 'Check your connection.' })
toast.info('Heads up', { description: 'A new version is available.' })`,
      render: () => (
        <>
          <Button variant="outline" onClick={() => toast('Event created')}>
            Default
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.success('Saved', { description: 'Your changes are live.' })
            }
          >
            Success
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.error('Could not save', {
                description: 'Check your connection.',
              })
            }
          >
            Error
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.info('Heads up', {
                description: 'A new version is available.',
              })
            }
          >
            Info
          </Button>
        </>
      ),
    },
  ],
})
