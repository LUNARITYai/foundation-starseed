import { Progress } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Progress',
  source: 'ui/Progress.tsx',
  group: 'Feedback',
  summary:
    'How far along something is. Leave `value` out for an indeterminate bar when you cannot know.',
  a11y: 'role="progressbar" with its value. It needs a name: pass aria-label or aria-labelledby.',
  examples: [
    {
      title: 'Determinate',
      layout: 'stack',
      render: () => (
        <>
          <Progress value={0} aria-label="Not started" />
          <Progress value={35} aria-label="Uploading" />
          <Progress value={100} aria-label="Complete" />
        </>
      ),
    },
    {
      title: 'Indeterminate',
      layout: 'stack',
      render: () => <Progress aria-label="Loading" />,
    },
  ],
})
