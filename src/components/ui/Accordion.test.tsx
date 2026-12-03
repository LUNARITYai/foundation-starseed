import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './accordion'

const Example = () => (
  <Accordion type="single" collapsible>
    <AccordionItem value="a">
      <AccordionTrigger>Is it accessible?</AccordionTrigger>
      <AccordionContent>Yes, it follows the WAI-ARIA pattern.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="b">
      <AccordionTrigger>Is it themeable?</AccordionTrigger>
      <AccordionContent>Through tokens.</AccordionContent>
    </AccordionItem>
  </Accordion>
)

describe('Accordion', () => {
  it('starts collapsed with accessible triggers', () => {
    render(<Example />)
    expect(
      screen.getByRole('button', { name: 'Is it accessible?' }),
    ).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText(/WAI-ARIA/)).not.toBeInTheDocument()
  })

  it('expands on click and collapses again', async () => {
    render(<Example />)
    const trigger = screen.getByRole('button', { name: 'Is it accessible?' })
    await userEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/WAI-ARIA/)).toBeVisible()
    await userEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('toggles with Enter and Space and moves between triggers with arrows', async () => {
    render(<Example />)
    await userEvent.tab()
    expect(
      screen.getByRole('button', { name: 'Is it accessible?' }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    expect(screen.getByText(/WAI-ARIA/)).toBeVisible()
    await userEvent.keyboard('{ArrowDown}')
    expect(
      screen.getByRole('button', { name: 'Is it themeable?' }),
    ).toHaveFocus()
    await userEvent.keyboard(' ')
    expect(screen.getByText('Through tokens.')).toBeVisible()
  })

  it('has no axe violations when open', async () => {
    const { container } = render(
      <Accordion type="single" defaultValue="a">
        <AccordionItem value="a">
          <AccordionTrigger>Question</AccordionTrigger>
          <AccordionContent>Answer</AccordionContent>
        </AccordionItem>
      </Accordion>,
    )
    await expectNoAxeViolations(container)
  })
})
