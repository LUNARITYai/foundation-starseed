import { Field, Switch } from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Switch',
  source: 'ui/switch.tsx',
  group: 'Forms',
  summary:
    'An on/off setting that takes effect immediately. Use a Checkbox when the choice is submitted with a form.',
  a11y: 'role="switch" with its checked state. Space toggles it.',
  examples: [
    {
      title: 'States',
      render: () => (
        <>
          <Switch aria-label="Off" />
          <Switch defaultChecked aria-label="On" />
          <Switch disabled aria-label="Disabled off" />
          <Switch disabled defaultChecked aria-label="Disabled on" />
        </>
      ),
    },
    {
      title: 'With a label',
      layout: 'stack',
      render: () => (
        <Field label="Email notifications" orientation="horizontal">
          <Switch defaultChecked />
        </Field>
      ),
    },
  ],
})
