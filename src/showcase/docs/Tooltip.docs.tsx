import { Plus } from 'lucide-react'
import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Tooltip',
  source: 'ui/tooltip.tsx',
  group: 'Overlays',
  summary:
    'A brief label for a control, shown on hover and focus. Use it to name icon-only buttons; never put anything essential or interactive inside.',
  a11y: 'Appears on keyboard focus as well as hover. It supplements, and does not replace, an accessible name on the trigger.',
  icons: ['Plus'],
  examples: [
    {
      title: 'On an icon button',
      render: () => (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button size="icon" variant="outline" aria-label="Add item">
                <Plus aria-hidden />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Add item</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ),
    },
  ],
})
