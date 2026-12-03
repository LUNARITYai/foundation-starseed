import {
  Checkbox,
  Field,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Textarea,
} from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Field',
  source: 'form/Field.tsx',
  group: 'Forms',
  summary:
    'Ties a label, a control, a hint and an error message together. It generates the ids and wires aria-describedby, aria-invalid and aria-required so no form has to do it by hand.',
  a11y: 'The label is associated with the control. The hint and error are announced as its description, and the error is an alert.',
  examples: [
    {
      title: 'Label, hint and error',
      layout: 'stack',
      render: () => (
        <>
          <Field label="Project name" hint="Shown in the sidebar.">
            <Input placeholder="Starseed" />
          </Field>
          <Field label="Email" required error="Enter a valid email address.">
            <Input type="email" defaultValue="not-an-email" />
          </Field>
          <Field label="Notes">
            <Textarea placeholder="Anything we should know?" />
          </Field>
        </>
      ),
    },
    {
      title: 'Checkbox and switch',
      layout: 'stack',
      render: () => (
        <>
          <Field label="Send me product updates" orientation="horizontal">
            <Checkbox />
          </Field>
          <Field label="Public profile" orientation="horizontal">
            <Switch defaultChecked />
          </Field>
        </>
      ),
    },
    {
      title: 'Wrapping a nested control',
      description:
        'Pass a function when the focusable element is not the one you render, as with Select.',
      layout: 'stack',
      code: `<Field label="Region" hint="Where your data lives.">
  {(control) => (
    <Select defaultValue="eu">
      <SelectTrigger {...control}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="eu">Europe</SelectItem>
        <SelectItem value="us">United States</SelectItem>
      </SelectContent>
    </Select>
  )}
</Field>`,
      render: () => (
        <Field label="Region" hint="Where your data lives.">
          {(control) => (
            <Select defaultValue="eu">
              <SelectTrigger {...control}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="eu">Europe</SelectItem>
                <SelectItem value="us">United States</SelectItem>
              </SelectContent>
            </Select>
          )}
        </Field>
      ),
    },
  ],
})
