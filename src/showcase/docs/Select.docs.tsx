import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Select',
  source: 'ui/select.tsx',
  group: 'Forms',
  summary:
    'Choose one option from a list. Built on Radix, so type-ahead, scrolling and positioning are handled. The trigger shares the field surface with Input.',
  a11y: 'A combobox with a listbox: arrow keys move, Enter selects, Escape closes, typing jumps to a match. Name the trigger with Field, a Label or aria-label.',
  examples: [
    {
      title: 'Default',
      layout: 'stack',
      render: () => (
        <Select defaultValue="medium">
          <SelectTrigger aria-label="Size">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="small">Small</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="large">Large</SelectItem>
          </SelectContent>
        </Select>
      ),
    },
    {
      title: 'With groups and a placeholder',
      layout: 'stack',
      render: () => (
        <Select>
          <SelectTrigger aria-label="Timezone">
            <SelectValue placeholder="Select a timezone" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Europe</SelectLabel>
              <SelectItem value="cet">Central European</SelectItem>
              <SelectItem value="eet">Eastern European</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Americas</SelectLabel>
              <SelectItem value="est">Eastern</SelectItem>
              <SelectItem value="pst">Pacific</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      ),
    },
    {
      title: 'Disabled',
      layout: 'stack',
      render: () => (
        <Select disabled>
          <SelectTrigger aria-label="Locked">
            <SelectValue placeholder="Unavailable" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="a">A</SelectItem>
          </SelectContent>
        </Select>
      ),
    },
  ],
})
