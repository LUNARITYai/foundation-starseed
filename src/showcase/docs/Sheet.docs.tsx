import {
  Button,
  Field,
  Input,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Sheet',
  source: 'ui/sheet.tsx',
  group: 'Overlays',
  summary:
    'A modal panel that slides in from an edge of the screen, for editing details, mobile navigation or mobile actions.',
  a11y: 'Always include a title and a description. Escape and the close button dismiss it; focus is trapped inside while it is open. Under reduced motion it fades instead of sliding.',
  examples: [
    {
      title: 'Edit details',
      render: () => (
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">Edit member</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Edit member</SheetTitle>
              <SheetDescription>
                Changes apply the next time they sign in.
              </SheetDescription>
            </SheetHeader>
            <Field label="Name">
              <Input defaultValue="Ada Lovelace" />
            </Field>
            <SheetFooter>
              <SheetClose asChild>
                <Button variant="outline">Cancel</Button>
              </SheetClose>
              <Button>Save</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ),
    },
    {
      title: 'Sides',
      render: () => (
        <>
          {(['right', 'left', 'top', 'bottom'] as const).map((side) => (
            <Sheet key={side}>
              <SheetTrigger asChild>
                <Button variant="outline">Open {side}</Button>
              </SheetTrigger>
              <SheetContent side={side}>
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                  <SheetDescription>
                    This sheet is attached to the {side} edge.
                  </SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          ))}
        </>
      ),
    },
  ],
})
