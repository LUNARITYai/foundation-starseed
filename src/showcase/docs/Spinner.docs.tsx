import { Button, Spinner } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Spinner',
  source: 'feedback/Spinner.tsx',
  group: 'Feedback',
  summary:
    'Shows that work of unknown length is in progress. Button renders it for its loading state.',
  a11y: 'Announces itself as a status labelled "Loading"; set `label` to say what is loading. Under reduced motion it pulses instead of spinning. Inside a loading Button it is hidden, because the button already carries aria-busy.',
  examples: [
    {
      title: 'Sizes',
      render: () => (
        <div className="flex items-center gap-4">
          <Spinner size="sm" />
          <Spinner />
          <Spinner size="lg" />
        </div>
      ),
    },
    {
      title: 'Custom label',
      render: () => <Spinner label="Saving draft" />,
    },
    {
      title: 'In a button',
      render: () => <Button loading>Saving</Button>,
    },
  ],
})
