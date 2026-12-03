import {
  Avatar,
  AvatarFallback,
  Badge,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components'
import { defineDoc } from '../registry/types'

export default defineDoc({
  name: 'Table',
  source: 'ui/Table.tsx',
  group: 'Data display',
  summary:
    'Tabular data with hairline row rules and mono column headers. It scrolls sideways on narrow screens instead of breaking the layout.',
  a11y: 'Real table semantics. Use a caption (or aria-label) as its name and scope="col" on column headers.',
  examples: [
    {
      title: 'Members',
      layout: 'fill',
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
            <TableRow>
              <TableCell className="font-medium">Ada Lovelace</TableCell>
              <TableCell>Admin</TableCell>
              <TableCell>
                <Badge variant="success">Active</Badge>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Grace Hopper</TableCell>
              <TableCell>Editor</TableCell>
              <TableCell>
                <Badge variant="success">Active</Badge>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Alan Turing</TableCell>
              <TableCell>Viewer</TableCell>
              <TableCell>
                <Badge variant="outline">Invited</Badge>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      ),
    },
    {
      title: 'With avatars',
      layout: 'fill',
      render: () => (
        <Table aria-label="Collaborators">
          <TableBody>
            <TableRow>
              <TableCell className="w-12">
                <Avatar size="sm">
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
              </TableCell>
              <TableCell className="font-medium">Ada Lovelace</TableCell>
              <TableCell className="text-right text-muted-foreground">
                Owner
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="w-12">
                <Avatar size="sm">
                  <AvatarFallback>GH</AvatarFallback>
                </Avatar>
              </TableCell>
              <TableCell className="font-medium">Grace Hopper</TableCell>
              <TableCell className="text-right text-muted-foreground">
                Editor
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      ),
    },
  ],
})
