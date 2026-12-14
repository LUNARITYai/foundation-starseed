import { useRef, useState } from 'react'

import {
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Combobox,
  DatePicker,
  Heading,
  Pagination,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Text,
  ToggleGroup,
  ToggleGroupItem,
  type DateRange,
} from '@/components'
import { formatDate } from '@/lib/date'

const AUTHORS = [
  'Ada Lovelace',
  'Grace Hopper',
  'Alan Turing',
  'Katherine Johnson',
]

const AUTHOR_OPTIONS = [
  { value: 'all', label: 'All authors' },
  ...AUTHORS.map((name) => ({ value: name, label: name })),
]

const CHANGES = [
  'Tune the dark theme borders',
  'Add the invoice export',
  'Fix focus order in settings',
  'Raise the upload limit',
  'Cache the team directory',
]

const STATUS_VARIANTS = {
  Ready: 'success',
  Failed: 'destructive',
  Canceled: 'outline',
} as const

const PAGE_SIZE = 4

/** Midnight `days` before today, so the example never looks stale. */
function daysAgo(days: number) {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() - days)
  return date
}

const DEPLOYMENTS = Array.from({ length: 20 }, (_, index) => ({
  id: 120 - index,
  title: CHANGES[index % CHANGES.length],
  author: AUTHORS[(index * 3) % AUTHORS.length],
  status:
    index % 7 === 2
      ? ('Failed' as const)
      : index % 9 === 4
        ? ('Canceled' as const)
        : ('Ready' as const),
  date: daysAgo(index * 2),
}))

/** A filterable, paged list: the composition matters here, not the data. */
export function DeploymentsExample() {
  const authorRef = useRef<HTMLButtonElement>(null)
  const [author, setAuthor] = useState('all')
  const [range, setRange] = useState<DateRange | undefined>()
  const [view, setView] = useState('detailed')
  const [page, setPage] = useState(1)

  const matches = DEPLOYMENTS.filter(
    (item) =>
      (author === 'all' || item.author === author) &&
      (!range?.from || item.date >= range.from) &&
      (!range?.to || item.date <= range.to),
  )
  const pageCount = Math.max(1, Math.ceil(matches.length / PAGE_SIZE))
  const rows = matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const filtered = author !== 'all' || range !== undefined

  return (
    <div
      role="region"
      aria-label="Example: deployments"
      className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-6 rounded-lg border border-border-strong p-5 sm:p-8"
    >
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#/example">Workspace</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#/example">Starseed Cloud</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Deployments</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid gap-1">
        <Heading as="h2" size="h3">
          Deployments
        </Heading>
        <Text variant="small" tone="muted">
          Every build of this project, newest first.
        </Text>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Combobox
          ref={authorRef}
          aria-label="Author"
          options={AUTHOR_OPTIONS}
          value={author}
          onValueChange={(next) => {
            setAuthor(next)
            setPage(1)
          }}
          searchPlaceholder="Search authors…"
          emptyText="No such author."
          className="sm:w-52"
        />
        <DatePicker
          mode="range"
          aria-label="Deployed between"
          placeholder="Any date"
          value={range}
          onValueChange={(next) => {
            setRange(next)
            setPage(1)
          }}
          className="sm:w-64"
        />
        {filtered && (
          <Button
            variant="ghost"
            onClick={() => {
              setAuthor('all')
              setRange(undefined)
              setPage(1)
              // This button is about to go away; keep focus in the bar.
              authorRef.current?.focus()
            }}
          >
            Clear filters
          </Button>
        )}
        <ToggleGroup
          type="single"
          aria-label="View"
          value={view}
          // Pressing the current view again would leave none selected.
          onValueChange={(next) => next && setView(next)}
          className="w-full sm:ml-auto sm:w-fit"
        >
          <ToggleGroupItem value="detailed" className="flex-1 sm:flex-none">
            Detailed
          </ToggleGroupItem>
          <ToggleGroupItem value="compact" className="flex-1 sm:flex-none">
            Compact
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <Table aria-label="Deployments">
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Change</TableHead>
            <TableHead scope="col">Status</TableHead>
            <TableHead scope="col" className="hidden sm:table-cell">
              Date
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((item) => {
            const date = formatDate(item.date, 'en-US', {
              month: 'short',
              day: 'numeric',
            })
            return (
              <TableRow key={item.id}>
                <TableCell className="w-full max-w-0">
                  <p className="truncate font-medium">{item.title}</p>
                  {view === 'detailed' && (
                    <p className="truncate text-xs text-muted-foreground">
                      #{item.id} · {item.author}
                      <span className="sm:hidden"> · {date}</span>
                    </p>
                  )}
                </TableCell>
                <TableCell>
                  <Badge variant={STATUS_VARIANTS[item.status]}>
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell className="hidden whitespace-nowrap sm:table-cell">
                  {date}
                </TableCell>
              </TableRow>
            )
          })}
          {rows.length === 0 && (
            <TableRow>
              <TableCell colSpan={3} className="text-muted-foreground">
                No deployments match these filters.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Text variant="small" tone="muted" role="status">
          {matches.length === 1
            ? '1 deployment'
            : `${matches.length} deployments`}
        </Text>
        <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
      </div>
    </div>
  )
}
