import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'AlertDialog',
  source: 'ui/alert-dialog.tsx',
  group: 'Overlays',
  summary:
    'A modal that confirms a destructive action, so one misclick cannot delete data. It ignores clicks outside and focuses Cancel when it opens.',
  a11y: 'Always include a title and a description. Escape cancels; focus starts on Cancel and is trapped inside while it is open. Use Dialog when the user may simply dismiss it.',
  examples: [
    {
      title: 'Confirm a deletion',
      render: () => (
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline">Delete project</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete project?</AlertDialogTitle>
              <AlertDialogDescription>
                This removes the project and its tokens. It cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant="destructive">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      ),
    },
  ],
})
