import { Home, Settings, Users } from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarGroupTrigger,
  SidebarHeader,
  SidebarItem,
  SidebarMenu,
  SidebarProvider,
  SidebarTrigger,
} from '@/components'
import { defineDoc } from '../registry/types'

const demo = (defaultOpen: boolean, label: string) => (
  <div className="h-80 w-full overflow-hidden rounded-lg border border-border">
    <SidebarProvider defaultOpen={defaultOpen}>
      <Sidebar aria-label={label}>
        <SidebarHeader>
          <span className="px-1 text-sm font-semibold">Starseed</span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarItem asChild active tooltip="Overview">
                <a href="#overview">
                  <Home aria-hidden />
                  <span>Overview</span>
                </a>
              </SidebarItem>
              <SidebarItem asChild tooltip="Members">
                <a href="#members">
                  <Users aria-hidden />
                  <span>Members</span>
                </a>
              </SidebarItem>
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupTrigger>Administration</SidebarGroupTrigger>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarItem asChild tooltip="Settings">
                  <a href="#settings">
                    <Settings aria-hidden />
                    <span>Settings</span>
                  </a>
                </SidebarItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <span className="px-1 text-xs text-muted-foreground">v0.4.0</span>
        </SidebarFooter>
      </Sidebar>
      <div className="flex-1 p-2">
        <SidebarTrigger />
      </div>
    </SidebarProvider>
  </div>
)

export default defineDoc({
  name: 'Sidebar',
  source: 'ui/sidebar.tsx',
  group: 'Navigation',
  summary:
    'Frames an app: a navigation landmark with a header, grouped items and a footer. It collapses to a rail of icons on desktop and opens as a Sheet from the left on narrow screens. Pass your router link to SidebarItem with asChild. The component does not persist its state; control it with open and onOpenChange.',
  a11y: 'A navigation landmark named by aria-label. The current item has aria-current="page" and the accent. The trigger is a labelled button with aria-expanded; in the rail each item keeps its accessible name and shows it in a tooltip. Group triggers expose aria-expanded. On narrow screens the sheet is a dialog and closes when an item is chosen.',
  icons: ['Home', 'Settings', 'Users'],
  examples: [
    {
      title: 'Expanded',
      layout: 'fill',
      render: () => demo(true, 'Expanded example'),
    },
    {
      title: 'Collapsed to a rail',
      description: 'Labels move into tooltips.',
      layout: 'fill',
      render: () => demo(false, 'Collapsed example'),
    },
  ],
})
