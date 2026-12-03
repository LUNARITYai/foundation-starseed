import { Field, RadioGroup, RadioGroupItem } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'RadioGroup',
  source: 'ui/radio-group.tsx',
  group: 'Forms',
  summary:
    'Choose exactly one of a few visible options. For more than about five, use Select.',
  a11y: 'One tab stop for the group; arrow keys move and select. Give the group an accessible name.',
  examples: [
    {
      title: 'Default',
      layout: 'stack',
      render: () => (
        <RadioGroup defaultValue="pro" aria-label="Plan">
          <Field label="Free" orientation="horizontal">
            <RadioGroupItem value="free" />
          </Field>
          <Field label="Pro" orientation="horizontal">
            <RadioGroupItem value="pro" />
          </Field>
          <Field label="Team" orientation="horizontal">
            <RadioGroupItem value="team" />
          </Field>
        </RadioGroup>
      ),
    },
    {
      title: 'Disabled',
      layout: 'stack',
      render: () => (
        <RadioGroup defaultValue="a" disabled aria-label="Locked choice">
          <Field label="Option A" orientation="horizontal">
            <RadioGroupItem value="a" />
          </Field>
          <Field label="Option B" orientation="horizontal">
            <RadioGroupItem value="b" />
          </Field>
        </RadioGroup>
      ),
    },
  ],
})
