import { render, screen, within } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { expectNoAxeViolations } from '@/test/axe'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './Table'

const Example = () => (
  <Table>
    <TableCaption>Team members</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead scope="col">Name</TableHead>
        <TableHead scope="col">Role</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell>Ada</TableCell>
        <TableCell>Admin</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>Grace</TableCell>
        <TableCell>Editor</TableCell>
      </TableRow>
    </TableBody>
  </Table>
)

describe('Table', () => {
  it('exposes table semantics with a caption as its name', () => {
    render(<Example />)
    expect(
      screen.getByRole('table', { name: 'Team members' }),
    ).toBeInTheDocument()
  })

  it('exposes column headers and data cells', () => {
    render(<Example />)
    expect(
      screen.getAllByRole('columnheader').map((h) => h.textContent),
    ).toEqual(['Name', 'Role'])
    const rows = screen.getAllByRole('row')
    expect(rows).toHaveLength(3)
    expect(within(rows[1]).getAllByRole('cell')).toHaveLength(2)
  })

  it('has no axe violations', async () => {
    const { container } = render(<Example />)
    await expectNoAxeViolations(container)
  })
})
