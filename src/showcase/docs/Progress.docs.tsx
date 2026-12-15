import { Progress } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Progress',
  source: 'ui/Progress.tsx',
  group: 'Feedback',
  summary:
    'How far along something is. Leave `value` out for an indeterminate bar when you cannot know.',
  a11y: 'role="progressbar" with its value. It needs a name: pass aria-label or aria-labelledby. A status variant is not enough by itself: say what happened in text next to the bar.',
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
      title: 'Status',
      description:
        'Once the outcome is known, color the fill with success or destructive, and say it in text too.',
      layout: 'stack',
      render: () => (
        <>
          <div className="grid gap-1.5">
            <Progress
              value={100}
              variant="success"
              aria-label="Upload complete"
            />
            <p className="text-sm text-muted-foreground">Upload complete</p>
          </div>
          <div className="grid gap-1.5">
            <Progress
              value={60}
              variant="destructive"
              aria-label="Upload failed"
            />
            <p className="text-sm text-muted-foreground">
              Upload failed at 60%
            </p>
          </div>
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
