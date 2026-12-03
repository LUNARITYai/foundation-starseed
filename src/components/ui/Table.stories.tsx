import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './Badge'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './Table'

const meta = {
  title: 'Data display/Table',
  component: Table,
  tags: ['autodocs'],
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

const rows = [
  { name: 'Ada Lovelace', role: 'Admin', status: 'Active' },
  { name: 'Grace Hopper', role: 'Editor', status: 'Active' },
  { name: 'Alan Turing', role: 'Viewer', status: 'Invited' },
] as const

export const Default: Story = {
  render: () => (
    <Table>
      <TableCaption>People with access to this project.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Name</TableHead>
          <TableHead scope="col">Role</TableHead>
          <TableHead scope="col">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.name}>
            <TableCell className="font-medium">{row.name}</TableCell>
            <TableCell>{row.role}</TableCell>
            <TableCell>
              <Badge variant={row.status === 'Active' ? 'success' : 'outline'}>
                {row.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}
