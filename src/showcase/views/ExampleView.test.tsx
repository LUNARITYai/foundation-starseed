import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { TooltipProvider } from '@/components'
import { expectNoAxeViolations } from '@/test/axe'
import { ExampleView } from './ExampleView'

describe('ExampleView', () => {
  it('composes a filter bar above a list framed by breadcrumb and pagination', async () => {
    const { container } = render(
      <TooltipProvider>
        <ExampleView />
      </TooltipProvider>,
    )

    for (const element of [
      screen.getByRole('navigation', { name: 'Breadcrumb' }),
      screen.getByRole('heading', { level: 2, name: 'Deployments' }),
      screen.getByRole('combobox', { name: 'Author' }),
      screen.getByRole('combobox', { name: 'Deployed between' }),
      screen.getByRole('radiogroup', { name: 'View' }),
      screen.getByRole('table', { name: 'Deployments' }),
      screen.getByRole('navigation', { name: 'Pagination' }),
    ]) {
      expect(element).toBeInTheDocument()
    }
    await expectNoAxeViolations(container)
  }, 30_000)
})
