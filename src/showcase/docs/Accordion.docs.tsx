import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Accordion',
  source: 'ui/accordion.tsx',
  group: 'Data display',
  summary:
    'Stacked sections that expand in place. Good for FAQs and settings groups; not for content people need to compare side by side.',
  a11y: 'The WAI-ARIA accordion pattern: Enter or Space toggles, Up and Down move between headers, Home and End jump.',
  examples: [
    {
      title: 'Single, collapsible',
      layout: 'stack',
      render: () => (
        <Accordion type="single" collapsible defaultValue="themes">
          <AccordionItem value="a11y">
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
            <AccordionContent>
              Yes. It follows the WAI-ARIA accordion pattern.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="themes">
            <AccordionTrigger>Can I re-theme it?</AccordionTrigger>
            <AccordionContent>
              Every color, radius and duration comes from a token.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="motion">
            <AccordionTrigger>Does it respect reduced motion?</AccordionTrigger>
            <AccordionContent>
              Yes. Animation collapses to an instant change.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      ),
    },
  ],
})
