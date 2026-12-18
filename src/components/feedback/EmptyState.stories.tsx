import type { Meta, StoryObj } from '@storybook/react-vite'
import { Inbox, SearchX } from 'lucide-react'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateMedia,
  EmptyStateTitle,
} from './EmptyState'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/Table'

const meta = {
  title: 'Feedback/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
} satisfies Meta<typeof EmptyState>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <EmptyState>
      <EmptyStateMedia>
        <Inbox />
      </EmptyStateMedia>
      <EmptyStateTitle as="h2">No projects yet</EmptyStateTitle>
      <EmptyStateDescription>
        Create your first project to start collecting work in one place.
      </EmptyStateDescription>
      <EmptyStateActions>
        <Button>Create project</Button>
        <Button variant="outline">Import</Button>
      </EmptyStateActions>
    </EmptyState>
  ),
}

export const InCard: Story = {
  render: () => (
    <Card className="max-w-lg">
      <EmptyState>
        <EmptyStateMedia>
          <SearchX />
        </EmptyStateMedia>
        <EmptyStateTitle as="h2">No results</EmptyStateTitle>
        <EmptyStateDescription>
          Nothing matches your search. Try another term.
        </EmptyStateDescription>
        <EmptyStateActions>
          <Button variant="outline">Clear search</Button>
        </EmptyStateActions>
      </EmptyState>
    </Card>
  ),
}

export const InTableCell: Story = {
  render: () => (
    <Table className="max-w-2xl">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Owner</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell colSpan={3}>
            <EmptyState>
              <EmptyStateMedia>
                <Inbox />
              </EmptyStateMedia>
              <EmptyStateTitle as="h2">No members</EmptyStateTitle>
              <EmptyStateDescription>
                Invite someone to share this workspace.
              </EmptyStateDescription>
              <EmptyStateActions>
                <Button size="sm">Invite member</Button>
              </EmptyStateActions>
            </EmptyState>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
}
