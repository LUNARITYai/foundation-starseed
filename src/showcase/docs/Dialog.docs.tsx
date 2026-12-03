import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  Input,
} from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Dialog',
  source: 'ui/dialog.tsx',
  group: 'Overlays',
  summary:
    'A modal that asks for attention or a decision. It traps focus, dims the page and returns focus to its trigger on close.',
  a11y: 'Always include a title and a description. Escape and the close button dismiss it; focus is trapped inside while it is open.',
  examples: [
    {
      title: 'Confirmation',
      render: () => (
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Delete project</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete project?</DialogTitle>
              <DialogDescription>
                This removes the project and its tokens. It cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button variant="destructive">Delete</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ),
    },
    {
      title: 'With a form',
      render: () => (
        <Dialog>
          <DialogTrigger asChild>
            <Button>Rename project</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Rename project</DialogTitle>
              <DialogDescription>
                The name appears in the sidebar and in shared links.
              </DialogDescription>
            </DialogHeader>
            <Field label="Name">
              <Input defaultValue="Starseed" />
            </Field>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ),
    },
  ],
})
