import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Ellipsis, Pencil, Trash2, UserPlus } from 'lucide-react'
import { Button } from './Button'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from './dropdown-menu'

const meta = {
  title: 'Overlays/DropdownMenu',
  component: DropdownMenu,
  tags: ['autodocs'],
} satisfies Meta<typeof DropdownMenu>

export default meta
type Story = StoryObj<typeof meta>

const Menu = ({ defaultOpen = false }: { defaultOpen?: boolean }) => {
  const [showGrid, setShowGrid] = useState(true)
  const [density, setDensity] = useState('comfortable')
  return (
    <DropdownMenu defaultOpen={defaultOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          Project <Ellipsis />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuLabel>Project</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <Pencil /> Rename
            <DropdownMenuShortcut>R</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <UserPlus /> Invite people
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Export</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>JSON</DropdownMenuItem>
              <DropdownMenuItem>CSS variables</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>View</DropdownMenuLabel>
        <DropdownMenuCheckboxItem
          checked={showGrid}
          onCheckedChange={setShowGrid}
        >
          Show grid
        </DropdownMenuCheckboxItem>
        <DropdownMenuRadioGroup value={density} onValueChange={setDensity}>
          <DropdownMenuRadioItem value="comfortable">
            Comfortable
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive>
          <Trash2 /> Delete
        </DropdownMenuItem>
        <DropdownMenuItem disabled>Archive (unavailable)</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export const Default: Story = {
  render: () => <Menu />,
}

// Radix hides the rest of the page with aria-hidden while a modal layer is open
// and traps focus inside it, but the trigger is still formally focusable, which
// axe reports. This is the expected shape of an open modal layer, so the rule is
// switched off for the stories that render one open.
const openLayerA11y = {
  config: { rules: [{ id: 'aria-hidden-focus', enabled: false }] },
}

// A modal layer that starts open would block the whole docs page.
export const Open: Story = {
  tags: ['!autodocs'],
  parameters: { a11y: openLayerA11y },
  render: () => (
    <div className="h-96">
      <Menu defaultOpen />
    </div>
  ),
}

export const Overview: Story = {
  tags: ['!autodocs'],
  parameters: { a11y: openLayerA11y },
  render: Open.render,
}
