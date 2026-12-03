import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Tabs',
  source: 'ui/tabs.tsx',
  group: 'Data display',
  summary:
    'Switch between related views in the same place. The active tab carries the accent as a 2px underline: the one place the accent shows up in navigation.',
  a11y: 'Arrow keys move between tabs, Home and End jump, and the panel is reachable with Tab. Name the list with aria-label.',
  examples: [
    {
      title: 'Settings tabs',
      layout: 'stack',
      render: () => (
        <Tabs defaultValue="account">
          <TabsList aria-label="Settings">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="members">Members</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
          </TabsList>
          <TabsContent value="account">Account settings.</TabsContent>
          <TabsContent value="members">Members and roles.</TabsContent>
          <TabsContent value="billing">Plans and invoices.</TabsContent>
        </Tabs>
      ),
    },
  ],
})
