import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './accordion'

// Accordion's props are a discriminated union (single | multiple), which
// Storybook's generic Meta cannot express, so the stories set props in render.
const meta: Meta = {
  title: 'Data display/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj

const items = (
  <>
    <AccordionItem value="a11y">
      <AccordionTrigger>Is it accessible?</AccordionTrigger>
      <AccordionContent>
        Yes. It follows the WAI-ARIA accordion pattern with full keyboard
        support.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="themes">
      <AccordionTrigger>Can I re-theme it?</AccordionTrigger>
      <AccordionContent>
        Every color, radius and duration comes from a design token.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="motion">
      <AccordionTrigger>Does it respect reduced motion?</AccordionTrigger>
      <AccordionContent>
        Yes. Animations collapse to an instant change when the user asks for it.
      </AccordionContent>
    </AccordionItem>
  </>
)

export const Single: Story = {
  render: () => (
    <Accordion type="single" collapsible defaultValue="a11y">
      {items}
    </Accordion>
  ),
}

export const Multiple: Story = {
  render: () => (
    <Accordion type="multiple" defaultValue={['a11y', 'themes']}>
      {items}
    </Accordion>
  ),
}
