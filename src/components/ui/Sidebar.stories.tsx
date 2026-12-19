import type { Meta, StoryObj } from '@storybook/react-vite'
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
} from './sidebar'

const meta = {
  title: 'Navigation/Sidebar',
  component: SidebarProvider,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="h-96 w-full max-w-3xl overflow-hidden rounded-lg border border-border">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <SidebarProvider {...args}>
      <Sidebar aria-label="Main">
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
  ),
} satisfies Meta<typeof SidebarProvider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Collapsed: Story = { args: { defaultOpen: false } }
