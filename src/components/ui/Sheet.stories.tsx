import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor, within } from 'storybook/test'
import { Button } from './Button'
import { Input } from './Input'
import { Label } from './label'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  type SheetContentProps,
} from './sheet'

const meta = {
  title: 'Overlays/Sheet',
  component: Sheet,
  tags: ['autodocs'],
} satisfies Meta<typeof Sheet>

export default meta
type Story = StoryObj<typeof meta>

type Side = NonNullable<SheetContentProps['side']>

function EditSheet({
  side,
  defaultOpen,
}: {
  side?: Side
  defaultOpen?: boolean
}) {
  return (
    <Sheet defaultOpen={defaultOpen}>
      <SheetTrigger asChild>
        <Button variant="outline">Edit member</Button>
      </SheetTrigger>
      <SheetContent side={side}>
        <SheetHeader>
          <SheetTitle>Edit member</SheetTitle>
          <SheetDescription>
            Changes apply the next time they sign in.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-2">
          <Label htmlFor="member-name">Name</Label>
          <Input id="member-name" defaultValue="Ada Lovelace" />
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Cancel</Button>
          </SheetClose>
          <Button>Save</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export const Default: Story = {
  render: () => <EditSheet />,
}

/** An open sheet must sit flush against its own edge of the viewport. */
const openOn = (side: Side): Story => ({
  // A modal layer that starts open would block the whole docs page.
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
  render: () => <EditSheet side={side} defaultOpen />,
  play: async ({ canvasElement }) => {
    const dialog = await within(canvasElement.ownerDocument.body).findByRole(
      'dialog',
    )
    const { documentElement } = canvasElement.ownerDocument
    await waitFor(() => {
      const box = dialog.getBoundingClientRect()
      const gap = {
        top: box.top,
        left: box.left,
        right: documentElement.clientWidth - box.right,
        bottom: documentElement.clientHeight - box.bottom,
      }
      expect(Math.round(gap[side])).toBe(0)
    })
  },
})

export const Right = openOn('right')
export const Left = openOn('left')
export const Top = openOn('top')
export const Bottom = openOn('bottom')
