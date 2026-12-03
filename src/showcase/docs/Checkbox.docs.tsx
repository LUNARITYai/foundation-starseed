import { Checkbox, Field } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Checkbox',
  source: 'ui/checkbox.tsx',
  group: 'Forms',
  summary:
    'A yes/no choice, or a partial selection with the indeterminate state. Checked is ink, not accent: the accent stays rare.',
  a11y: 'Space toggles it. Pair it with a label (Field with orientation="horizontal") so the whole row is clickable.',
  examples: [
    {
      title: 'States',
      render: () => (
        <>
          <Checkbox aria-label="Unchecked" />
          <Checkbox defaultChecked aria-label="Checked" />
          <Checkbox checked="indeterminate" aria-label="Indeterminate" />
          <Checkbox aria-invalid aria-label="Invalid" />
          <Checkbox disabled aria-label="Disabled" />
          <Checkbox disabled defaultChecked aria-label="Disabled checked" />
        </>
      ),
    },
    {
      title: 'With a label',
      layout: 'stack',
      render: () => (
        <Field label="Accept the terms" orientation="horizontal">
          <Checkbox />
        </Field>
      ),
    },
  ],
})
