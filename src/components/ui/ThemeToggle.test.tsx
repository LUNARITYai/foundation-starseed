import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { ThemeToggle } from './ThemeToggle'

const root = document.documentElement

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorage.clear()
    root.dataset.theme = 'light'
  })

  afterEach(() => {
    delete root.dataset.theme
  })

  it('has an accessible name describing the action', () => {
    render(<ThemeToggle />)
    expect(
      screen.getByRole('button', { name: 'Switch to dark theme' }),
    ).toBeInTheDocument()
  })

  it('toggles data-theme on <html> and persists the choice', async () => {
    render(<ThemeToggle />)
    await userEvent.click(screen.getByRole('button'))

    expect(root.dataset.theme).toBe('dark')
    expect(localStorage.getItem('theme')).toBe('dark')
    expect(
      screen.getByRole('button', { name: 'Switch to light theme' }),
    ).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button'))
    expect(root.dataset.theme).toBe('light')
    expect(localStorage.getItem('theme')).toBe('light')
  })

  it('is operable with the keyboard', async () => {
    render(<ThemeToggle />)
    await userEvent.tab()
    expect(screen.getByRole('button')).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    expect(root.dataset.theme).toBe('dark')
    await userEvent.keyboard(' ')
    expect(root.dataset.theme).toBe('light')
  })

  it('reflects an existing dark theme on mount', () => {
    root.dataset.theme = 'dark'
    render(<ThemeToggle />)
    expect(
      screen.getByRole('button', { name: 'Switch to light theme' }),
    ).toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = render(<ThemeToggle />)
    const results = await axe.run(container)
    expect(results.violations).toEqual([])
  })
})
