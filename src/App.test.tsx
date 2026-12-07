import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import { VIEWS } from '@/showcase/route'
import { site } from '@/site'
import App from './App'

const go = (view: string) =>
  act(() => {
    window.location.hash = `#/${view}`
  })

afterEach(() => {
  window.location.hash = ''
})

describe('App', () => {
  it('has the page landmarks and a skip link', () => {
    render(<App />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(
      screen.getByRole('navigation', { name: 'Primary' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Skip to content' }),
    ).toBeInTheDocument()
  })

  it('moves focus to <main> from the skip link without changing the route', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('link', { name: 'Skip to content' }))
    expect(screen.getByRole('main')).toHaveFocus()
    expect(window.location.hash).not.toBe('#main-content')
  })

  it.each(VIEWS.map((view) => view.id))(
    'renders the %s view with exactly one h1 and no axe violations',
    async (view) => {
      go(view)
      const { container } = render(<App />)
      // Heavier views are lazy-loaded: wait for the view's h1 to arrive.
      expect(
        await screen.findAllByRole(
          'heading',
          { level: 1 },
          { timeout: 10_000 },
        ),
      ).toHaveLength(1)
      expect(
        within(screen.getByRole('navigation', { name: 'Primary' })).getByRole(
          'link',
          { current: 'page' },
        ),
      ).toHaveAccessibleName(VIEWS.find((v) => v.id === view)!.label)
      await expectNoAxeViolations(container)
    },
    30_000,
  )

  it('switches view when the hash changes, and updates the title', async () => {
    render(<App />)
    go('tokens')
    await waitFor(() => expect(document.title).toBe(`Tokens · ${site.name}`))
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /decisions behind/i },
        { timeout: 10_000 },
      ),
    ).toBeInTheDocument()
  })

  it('opens the playground from the header and closes it with Escape', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: 'Playground' }))
    const panel = screen.getByRole('region', { name: 'Playground' })
    expect(panel).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    expect(
      screen.queryByRole('region', { name: 'Playground' }),
    ).not.toBeInTheDocument()
  })
})
