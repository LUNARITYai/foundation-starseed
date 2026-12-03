import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './Card'
import { Button } from './Button'
import { Badge } from './Badge'

const meta = {
  title: 'Layout/Card',
  component: Card,
  tags: ['autodocs'],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card description goes here.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm">Card content area.</p>
      </CardContent>
      <CardFooter>
        <Button>Action</Button>
      </CardFooter>
    </Card>
  ),
}

export const Overview: Story = {
  render: () => (
    <div className="flex flex-wrap items-start gap-6">
      <Card className="w-80">
        <CardHeader>
          <CardTitle>Project setup</CardTitle>
          <CardDescription>Your design system is ready.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Tokens, components and tooling are configured.
          </p>
        </CardContent>
        <CardFooter className="gap-2">
          <Button size="sm">Get started</Button>
          <Button size="sm" variant="ghost">
            Later
          </Button>
        </CardFooter>
      </Card>
      <Card className="w-80">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Releases</CardTitle>
            <Badge variant="success">Live</Badge>
          </div>
          <CardDescription>Content only, no footer.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="font-mono text-3xl tracking-tight">v0.1.0</p>
        </CardContent>
      </Card>
    </div>
  ),
}
