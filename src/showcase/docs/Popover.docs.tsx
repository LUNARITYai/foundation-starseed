import {
  Button,
  Field,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Text,
} from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Popover',
  source: 'ui/popover.tsx',
  group: 'Overlays',
  summary:
    'Rich content anchored to a trigger, such as a small form or details. Unlike a dialog it does not block the page; unlike a tooltip it can hold interactive content.',
  a11y: 'Escape or an outside click closes it and returns focus to the trigger. Give the content an aria-label.',
  examples: [
    {
      title: 'A small form',
      render: () => (
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Dimensions</Button>
          </PopoverTrigger>
          <PopoverContent aria-label="Dimensions">
            <div className="grid gap-3">
              <Text variant="small" className="font-medium">
                Dimensions
              </Text>
              <Field label="Width">
                <Input defaultValue="100%" />
              </Field>
            </div>
          </PopoverContent>
        </Popover>
      ),
    },
  ],
})
