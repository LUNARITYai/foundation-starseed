import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs'

const meta = {
  title: 'Data display/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-[28rem] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

const Example = () => (
  <Tabs defaultValue="account">
    <TabsList>
      <TabsTrigger value="account">Account</TabsTrigger>
      <TabsTrigger value="members">Members</TabsTrigger>
      <TabsTrigger value="billing">Billing</TabsTrigger>
    </TabsList>
    <TabsContent value="account">
      <p className="text-sm text-muted-foreground">
        Manage your profile and preferences.
      </p>
    </TabsContent>
    <TabsContent value="members">
      <p className="text-sm text-muted-foreground">
        Invite people and set their roles.
      </p>
    </TabsContent>
    <TabsContent value="billing">
      <p className="text-sm text-muted-foreground">
        Plans, invoices and payment methods.
      </p>
    </TabsContent>
  </Tabs>
)

export const Default: Story = { render: () => <Example /> }

const DisabledExample = () => (
  <Tabs defaultValue="account">
    <TabsList>
      <TabsTrigger value="account">Account</TabsTrigger>
      <TabsTrigger value="members">Members</TabsTrigger>
      <TabsTrigger value="billing" disabled>
        Billing
      </TabsTrigger>
    </TabsList>
    <TabsContent value="account">
      <p className="text-sm text-muted-foreground">Account settings.</p>
    </TabsContent>
  </Tabs>
)

export const WithDisabledTab: Story = { render: () => <DisabledExample /> }

export const Overview: Story = {
  render: () => (
    <div className="grid gap-10">
      <Example />
      <DisabledExample />
    </div>
  ),
}
