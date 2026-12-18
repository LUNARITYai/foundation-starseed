import { Inbox, SearchX } from 'lucide-react'
import {
  Button,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateMedia,
  EmptyStateTitle,
} from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'EmptyState',
  source: 'feedback/EmptyState.tsx',
  group: 'Feedback',
  summary:
    'What an empty table, list or search result shows instead of nothing: a short explanation and the next step. It has no border of its own, so it sits in a Card, a table cell or a page.',
  a11y: 'The title is a real heading whose level the caller chooses with `as`, so the page outline stays correct. The media is decorative and hidden from screen readers. Actions are ordinary Buttons, reachable with Tab.',
  examples: [
    {
      title: 'With an action',
      layout: 'fill',
      render: () => (
        <EmptyState>
          <EmptyStateMedia>
            <Inbox />
          </EmptyStateMedia>
          <EmptyStateTitle as="h3">No projects yet</EmptyStateTitle>
          <EmptyStateDescription>
            Create your first project to start collecting work in one place.
          </EmptyStateDescription>
          <EmptyStateActions>
            <Button>Create project</Button>
          </EmptyStateActions>
        </EmptyState>
      ),
    },
    {
      title: 'Search with no results',
      layout: 'fill',
      render: () => (
        <EmptyState>
          <EmptyStateMedia>
            <SearchX />
          </EmptyStateMedia>
          <EmptyStateTitle as="h3">No results</EmptyStateTitle>
          <EmptyStateDescription>
            Nothing matches your search. Try another term or clear the filters.
          </EmptyStateDescription>
          <EmptyStateActions>
            <Button variant="outline">Clear filters</Button>
            <Button variant="ghost">Get help</Button>
          </EmptyStateActions>
        </EmptyState>
      ),
    },
  ],
})
