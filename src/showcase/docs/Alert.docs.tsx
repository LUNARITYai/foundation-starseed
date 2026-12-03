import { Alert, AlertDescription, AlertTitle } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Alert',
  source: 'feedback/Alert.tsx',
  group: 'Feedback',
  summary:
    'An inline message about the state of something. Status is carried by an icon and a border on a neutral surface, so it never shouts.',
  a11y: 'Warnings and errors use role="alert" and interrupt; the rest use role="status" and wait. The icon is decorative: the title carries the meaning.',
  examples: [
    {
      title: 'Variants',
      layout: 'fill',
      render: () => (
        <>
          <Alert>
            <AlertTitle>Default</AlertTitle>
            <AlertDescription>A neutral note.</AlertDescription>
          </Alert>
          <Alert variant="info">
            <AlertTitle>Info</AlertTitle>
            <AlertDescription>Something worth knowing.</AlertDescription>
          </Alert>
          <Alert variant="success">
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>Your changes were saved.</AlertDescription>
          </Alert>
          <Alert variant="warning">
            <AlertTitle>Warning</AlertTitle>
            <AlertDescription>
              This plan is nearly at its limit.
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertTitle>Destructive</AlertTitle>
            <AlertDescription>
              The deploy failed. Check the logs.
            </AlertDescription>
          </Alert>
        </>
      ),
    },
  ],
})
