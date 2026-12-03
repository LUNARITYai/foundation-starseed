import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Card',
  source: 'ui/Card.tsx',
  group: 'Layout',
  summary:
    'A bordered surface for a unit of content. Depth is a hairline border, not a shadow: shadows are kept for things that float.',
  examples: [
    {
      title: 'Header, content and footer',
      layout: 'stack',
      render: () => (
        <Card>
          <CardHeader>
            <CardTitle>Project setup</CardTitle>
            <CardDescription>Your design system is ready.</CardDescription>
          </CardHeader>
          <CardContent>Tokens, themes and components are wired up.</CardContent>
          <CardFooter className="gap-2">
            <Button size="sm">Continue</Button>
            <Button size="sm" variant="outline">
              Cancel
            </Button>
          </CardFooter>
        </Card>
      ),
    },
  ],
})
