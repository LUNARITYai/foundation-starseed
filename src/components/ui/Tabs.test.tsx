import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs'

function Example() {
  return (
    <Tabs defaultValue="account">
      <TabsList aria-label="Settings">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsTrigger value="billing" disabled>
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account panel</TabsContent>
      <TabsContent value="members">Members panel</TabsContent>
      <TabsContent value="billing">Billing panel</TabsContent>
    </Tabs>
  )
}

describe('Tabs', () => {
  it('shows the default tab as selected with its panel', () => {
    render(<Example />)
    expect(screen.getByRole('tab', { name: 'Account' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Account panel')
  })

  it('switches panel on click', async () => {
    render(<Example />)
    await userEvent.click(screen.getByRole('tab', { name: 'Members' }))
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Members panel')
  })

  it('moves between tabs with the arrow keys, skipping disabled ones', async () => {
    render(<Example />)
    await userEvent.tab()
    expect(screen.getByRole('tab', { name: 'Account' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Members' })).toHaveFocus()
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Members panel')
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Account' })).toHaveFocus()
  })

  it('has no axe violations', async () => {
    const { container } = render(<Example />)
    await expectNoAxeViolations(container)
  })
})
