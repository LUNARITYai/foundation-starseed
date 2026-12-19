import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { TooltipProvider } from '@/components'
import { expectNoAxeViolations } from '@/test/axe'
import { ExampleView } from './ExampleView'

function renderExample() {
  const view = render(
    <TooltipProvider>
      <ExampleView />
    </TooltipProvider>,
  )
  const region = screen.getByRole('region', {
    name: 'Example: settings in an app shell',
  })
  return { ...view, region }
}

describe('Settings example', () => {
  it('composes sidebar, collapsible, empty state, alert dialog and a saving button', async () => {
    const user = userEvent.setup()
    const { container, region } = renderExample()
    const shell = within(region)

    // Sidebar with grouped navigation and the settings page marked current.
    const nav = shell.getByRole('navigation', { name: 'App sections' })
    expect(within(nav).getByText('Workspace')).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'Settings' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(
      within(nav).getByRole('link', { name: 'Overview' }),
    ).not.toHaveAttribute('aria-current')

    // Headings take their levels from the page: h1 page, h2 example, h3 sections, h4 below.
    expect(
      shell.getByRole('heading', { level: 2, name: 'Project settings' }),
    ).toBeInTheDocument()
    expect(
      shell.getByRole('heading', { level: 4, name: 'No API keys yet' }),
    ).toBeInTheDocument()

    // Empty state with an action.
    expect(
      shell.getByRole('button', { name: 'Create API key' }),
    ).toBeInTheDocument()

    // Collapsible advanced section.
    const advanced = shell.getByRole('button', { name: 'Advanced settings' })
    expect(advanced).toHaveAttribute('aria-expanded', 'false')
    await user.click(advanced)
    expect(advanced).toHaveAttribute('aria-expanded', 'true')
    expect(
      shell.getByRole('switch', { name: 'Maintenance mode' }),
    ).toBeInTheDocument()

    // Save button shows its loading state.
    const save = shell.getByRole('button', { name: 'Save changes' })
    await user.click(save)
    expect(
      await shell.findByRole('button', { name: 'Saving' }),
    ).toHaveAttribute('aria-busy', 'true')
    await waitFor(() =>
      expect(shell.getByRole('button', { name: 'Save changes' })).toBeEnabled(),
    )

    // Delete flow goes through an AlertDialog.
    await user.click(shell.getByRole('button', { name: 'Delete project' }))
    const dialog = await screen.findByRole('alertdialog', {
      name: 'Delete Starseed Cloud?',
    })
    expect(
      within(dialog).getByRole('button', { name: 'Cancel' }),
    ).toBeInTheDocument()
    await user.click(within(dialog).getByRole('button', { name: 'Cancel' }))
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())

    await expectNoAxeViolations(container)
  }, 30_000)
})
