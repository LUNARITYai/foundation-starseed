import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Collapsible',
  source: 'ui/collapsible.tsx',
  group: 'Data display',
  summary:
    'A trigger that shows and hides one region. Use it for a single optional section such as "Show advanced settings"; use Accordion for a stack of sections.',
  a11y: 'The trigger is a button with aria-expanded and aria-controls; Enter or Space toggles. Under reduced motion the region appears and disappears without sliding.',
  examples: [
    {
      title: 'Uncontrolled',
      layout: 'stack',
      render: () => (
        <Collapsible className="space-y-2">
          <CollapsibleTrigger>Show advanced settings</CollapsibleTrigger>
          <CollapsibleContent>
            <p className="text-muted-foreground">
              Retries, timeouts and cache rules live here.
            </p>
          </CollapsibleContent>
        </Collapsible>
      ),
    },
    {
      title: 'Open by default',
      layout: 'stack',
      render: () => (
        <Collapsible defaultOpen className="space-y-2">
          <CollapsibleTrigger>Hide details</CollapsibleTrigger>
          <CollapsibleContent>
            <p className="text-muted-foreground">
              Starts open with <code>defaultOpen</code>.
            </p>
          </CollapsibleContent>
        </Collapsible>
      ),
    },
    {
      title: 'Disabled',
      layout: 'stack',
      render: () => (
        <Collapsible disabled>
          <CollapsibleTrigger>Not available</CollapsibleTrigger>
          <CollapsibleContent>Hidden.</CollapsibleContent>
        </Collapsible>
      ),
    },
  ],
})
