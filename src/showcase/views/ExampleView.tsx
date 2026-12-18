import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react'
import { CreditCard, Ellipsis, Info, Settings2, Users } from 'lucide-react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Field,
  Heading,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Skeleton,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Text,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  toast,
} from '@/components'
import { cn } from '@/lib/utils'
import { PageHeader } from '../ui/Page'
import { DeploymentsExample } from './DeploymentsExample'
import { SettingsExample } from './SettingsExample'

type Role = 'Admin' | 'Editor' | 'Viewer'

interface Member {
  id: number
  name: string
  email: string
  role: Role
  status: 'Active' | 'Invited'
}

const SEED: Member[] = [
  {
    id: 1,
    name: 'Ada Lovelace',
    email: 'ada@starseed.dev',
    role: 'Admin',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Grace Hopper',
    email: 'grace@starseed.dev',
    role: 'Editor',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Alan Turing',
    email: 'alan@starseed.dev',
    role: 'Viewer',
    status: 'Invited',
  },
  {
    id: 4,
    name: 'Katherine Johnson',
    email: 'katherine@starseed.dev',
    role: 'Editor',
    status: 'Active',
  },
]

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')

/** Pretends to fetch: `loading` is true for `ms`, and again after `reload()`. */
function useSimulatedLoad(ms: number) {
  const [loading, setLoading] = useState(true)
  const [run, setRun] = useState(0)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), ms)
    return () => window.clearTimeout(timer)
  }, [run, ms])

  return {
    loading,
    reload: () => {
      setLoading(true)
      setRun((value) => value + 1)
    },
  }
}

function SectionHeader({
  title,
  description,
  action,
}: {
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="grid gap-1">
        <Heading as="h2" size="h3">
          {title}
        </Heading>
        <Text variant="small" tone="muted">
          {description}
        </Text>
      </div>
      {action}
    </div>
  )
}

function DeleteProject() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive" size="sm">
          Delete project
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Starseed Cloud?</DialogTitle>
          <DialogDescription>
            This removes the project, its tokens and its members. It cannot be
            undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button
              variant="destructive"
              onClick={() =>
                toast.error('Project deleted', {
                  description: 'This is a demo: nothing was removed.',
                })
              }
            >
              Delete
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function GeneralSettings() {
  const formRef = useRef<HTMLFormElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const visibilityId = useId()
  const [name, setName] = useState('Starseed Cloud')
  const [slug, setSlug] = useState('starseed-cloud')
  const [errors, setErrors] = useState<{ name?: string; slug?: string }>({})
  const [saving, setSaving] = useState(false)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function submit(event: FormEvent) {
    event.preventDefault()
    const next: typeof errors = {}
    if (!name.trim()) next.name = 'Give the project a name.'
    if (!/^[a-z0-9-]+$/.test(slug)) {
      next.slug = 'Use lowercase letters, numbers and dashes.'
    }
    setErrors(next)

    if (Object.keys(next).length) {
      // Move focus to the first problem once the error state has rendered.
      requestAnimationFrame(() =>
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      )
      return
    }

    setSaving(true)
    timer.current = window.setTimeout(() => {
      setSaving(false)
      toast.success('Settings saved', {
        description: `${name.trim()} is up to date.`,
      })
    }, 900)
  }

  return (
    <div className="grid gap-8">
      <SectionHeader
        title="General"
        description="How this project appears to you and your team."
      />
      <form
        ref={formRef}
        onSubmit={submit}
        noValidate
        className="grid max-w-xl gap-6"
      >
        <Field label="Project name" required error={errors.name}>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field
          label="URL"
          hint={`starseed.app/${slug || '…'}`}
          error={errors.slug}
        >
          <Input
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="font-mono"
          />
        </Field>
        <Field label="Description" hint="A line or two for the team directory.">
          <Textarea defaultValue="Tokens, themes and components for our product." />
        </Field>
        <Field label="Region">
          {(control) => (
            <Select defaultValue="eu">
              <SelectTrigger {...control}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="eu">Europe (Frankfurt)</SelectItem>
                <SelectItem value="us">United States (Virginia)</SelectItem>
                <SelectItem value="ap">Asia Pacific (Singapore)</SelectItem>
              </SelectContent>
            </Select>
          )}
        </Field>

        <div role="group" aria-labelledby={visibilityId} className="grid gap-3">
          <span id={visibilityId} className="text-sm font-medium leading-none">
            Visibility
          </span>
          <RadioGroup defaultValue="team" aria-labelledby={visibilityId}>
            <Field label="Private: only you" orientation="horizontal">
              <RadioGroupItem value="private" />
            </Field>
            <Field
              label="Team: everyone in your workspace"
              orientation="horizontal"
            >
              <RadioGroupItem value="team" />
            </Field>
            <Field
              label="Public: anyone with the link"
              orientation="horizontal"
            >
              <RadioGroupItem value="public" />
            </Field>
          </RadioGroup>
        </div>

        <div className="grid gap-4">
          <Field label="Email me about deploys" orientation="horizontal">
            <Switch defaultChecked />
          </Field>
          <Field
            label="Include me in the weekly digest"
            orientation="horizontal"
          >
            <Checkbox defaultChecked />
          </Field>
        </div>

        <div className="flex gap-3">
          <Button type="submit" variant="accent" loading={saving}>
            {saving ? 'Saving' : 'Save changes'}
          </Button>
          <Button type="reset" variant="ghost" onClick={() => setErrors({})}>
            Cancel
          </Button>
        </div>
      </form>

      <Separator />

      <div className="grid max-w-xl gap-4">
        <Heading as="h3" size="h5">
          Danger zone
        </Heading>
        <Alert variant="destructive">
          <AlertTitle>Deleting a project is permanent</AlertTitle>
          <AlertDescription>
            Members lose access immediately and tokens are removed.
          </AlertDescription>
        </Alert>
        <div>
          <DeleteProject />
        </div>
      </div>
    </div>
  )
}

function InviteDialog({ onInvite }: { onInvite: (member: Member) => void }) {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<Role>('Editor')
  const [error, setError] = useState<string | undefined>()

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter a valid email address.')
      return
    }
    onInvite({
      id: Date.now(),
      name: email.split('@')[0],
      email,
      role,
      status: 'Invited',
    })
    toast.success('Invitation sent', { description: email })
    setOpen(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) {
          setEmail('')
          setError(undefined)
        }
      }}
    >
      <DialogTrigger asChild>
        <Button variant="accent">Invite member</Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={submit} noValidate className="grid gap-5">
          <DialogHeader>
            <DialogTitle>Invite a teammate</DialogTitle>
            <DialogDescription>
              They will get an email with a link to join this project.
            </DialogDescription>
          </DialogHeader>
          <Field label="Email" required error={error}>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="teammate@company.com"
            />
          </Field>
          <Field label="Role">
            {(control) => (
              <Select value={role} onValueChange={(v) => setRole(v as Role)}>
                <SelectTrigger {...control}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="Editor">Editor</SelectItem>
                  <SelectItem value="Viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            )}
          </Field>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Send invite</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function MemberRow({
  member,
  onRemove,
}: {
  member: Member
  onRemove: (member: Member) => void
}) {
  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-3">
          <Avatar size="sm">
            <AvatarFallback>{initials(member.name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate font-medium">{member.name}</p>
            <p className="truncate text-xs text-muted-foreground">
              {member.email}
            </p>
          </div>
        </div>
      </TableCell>
      <TableCell className="hidden sm:table-cell">{member.role}</TableCell>
      <TableCell>
        <Badge variant={member.status === 'Active' ? 'success' : 'outline'}>
          {member.status}
        </Badge>
      </TableCell>
      <TableCell className="w-12 text-right">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="size-8"
              aria-label={`Actions for ${member.name}`}
            >
              <Ellipsis aria-hidden />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{member.name}</DropdownMenuLabel>
            <DropdownMenuItem
              onSelect={() => toast(`Role change for ${member.name} is a demo`)}
            >
              Change role
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => toast(`Reminder sent to ${member.email}`)}
            >
              Resend invite
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem destructive onSelect={() => onRemove(member)}>
              Remove
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  )
}

function MembersSettings({
  members,
  setMembers,
}: {
  members: Member[]
  setMembers: (update: (current: Member[]) => Member[]) => void
}) {
  const { loading, reload } = useSimulatedLoad(1200)

  return (
    <div className="grid gap-8">
      <SectionHeader
        title="Members"
        description="People with access to this project."
        action={
          <InviteDialog
            onInvite={(member) => setMembers((current) => [...current, member])}
          />
        }
      />

      {loading ? (
        <div
          aria-busy="true"
          aria-label="Loading members"
          role="status"
          className="grid gap-4"
        >
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="flex items-center gap-3">
              <Skeleton className="size-8 rounded-full" />
              <div className="grid flex-1 gap-2">
                <Skeleton className="h-3 w-1/3" />
                <Skeleton className="h-3 w-1/2" />
              </div>
              <Skeleton className="h-5 w-16" />
            </div>
          ))}
        </div>
      ) : (
        <Table aria-label="Project members">
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Member</TableHead>
              <TableHead scope="col" className="hidden sm:table-cell">
                Role
              </TableHead>
              <TableHead scope="col">Status</TableHead>
              <TableHead scope="col">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((member) => (
              <MemberRow
                key={member.id}
                member={member}
                onRemove={(removed) => {
                  setMembers((current) =>
                    current.filter((m) => m.id !== removed.id),
                  )
                  toast(`${removed.name} was removed`)
                }}
              />
            ))}
          </TableBody>
        </Table>
      )}

      <div>
        <Button variant="outline" size="sm" onClick={reload} disabled={loading}>
          Reload list
        </Button>
      </div>
    </div>
  )
}

function BillingSettings() {
  return (
    <div className="grid gap-8">
      <SectionHeader
        title="Billing"
        description="Your plan and what it includes."
      />
      <Card className="max-w-xl">
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <CardTitle>Pro plan</CardTitle>
            <Badge variant="outline">Monthly</Badge>
          </div>
          <CardDescription>$24 per member, billed monthly.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-1.5">
              Storage
              <Popover>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <PopoverTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-6"
                        aria-label="What counts toward storage?"
                      >
                        <Info aria-hidden className="size-3.5" />
                      </Button>
                    </PopoverTrigger>
                  </TooltipTrigger>
                  <TooltipContent>What counts?</TooltipContent>
                </Tooltip>
                <PopoverContent aria-label="Storage details">
                  <Text variant="small">
                    Design files, exports and version history count toward
                    storage. Deleted files are removed after 30 days.
                  </Text>
                </PopoverContent>
              </Popover>
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              86 / 100 GB
            </span>
          </div>
          <Progress value={86} aria-label="Storage used" />
        </CardContent>
      </Card>
      <Alert variant="warning" className="max-w-xl">
        <AlertTitle>Storage is almost full</AlertTitle>
        <AlertDescription>
          You have used 86% of your storage. Remove old exports or upgrade.
        </AlertDescription>
      </Alert>
      <Accordion type="single" collapsible className="max-w-xl">
        <AccordionItem value="change">
          <AccordionTrigger>Can I change plans later?</AccordionTrigger>
          <AccordionContent>
            Yes. Changes apply to your next invoice and are prorated.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="invoice">
          <AccordionTrigger>Where do I find invoices?</AccordionTrigger>
          <AccordionContent>
            Invoices are emailed to the billing contact each month.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

const SECTIONS = [
  { id: 'general', label: 'General', icon: Settings2 },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'billing', label: 'Billing', icon: CreditCard },
] as const

type SectionId = (typeof SECTIONS)[number]['id']

function ProjectSettings() {
  const [section, setSection] = useState<SectionId>('general')
  const [members, setMembers] = useState<Member[]>(SEED)

  return (
    <div
      role="region"
      aria-label="Example: project settings"
      className="overflow-hidden rounded-lg border border-border-strong"
    >
      <div className="flex h-14 items-center justify-between gap-3 border-b border-border px-4">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar size="sm">
            <AvatarFallback>SC</AvatarFallback>
          </Avatar>
          <span className="truncate text-sm font-semibold tracking-tight">
            Starseed Cloud
          </span>
          <Badge variant="outline" className="hidden sm:inline-flex">
            Pro
          </Badge>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Account menu">
              <Avatar size="sm">
                <AvatarFallback>KO</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Signed in as KO</DropdownMenuLabel>
            <DropdownMenuItem onSelect={() => toast('Profile is a demo')}>
              Profile
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => toast('Signed out (demo)')}>
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="grid lg:grid-cols-[14rem_minmax(0,1fr)]">
        <nav
          aria-label="Settings sections"
          className="flex gap-1 overflow-x-auto border-b border-border p-2 lg:flex-col lg:border-b-0 lg:border-r lg:p-3"
        >
          {SECTIONS.map(({ id, label, icon: Icon }) => (
            <Button
              key={id}
              variant="ghost"
              aria-current={section === id ? 'page' : undefined}
              onClick={() => setSection(id)}
              className={cn('justify-start', section === id && 'bg-muted')}
            >
              <Icon aria-hidden />
              {label}
            </Button>
          ))}
        </nav>
        <div className="min-w-0 p-5 sm:p-8">
          {section === 'general' && <GeneralSettings />}
          {section === 'members' && (
            <MembersSettings members={members} setMembers={setMembers} />
          )}
          {section === 'billing' && <BillingSettings />}
        </div>
      </div>
    </div>
  )
}

export function ExampleView() {
  return (
    <>
      <PageHeader
        index="03"
        label="Example"
        title="A real screen, from the library only"
      >
        A fictional product in three screens: a team and project form, a
        deployments table with filters, and project settings inside an app shell
        with a sidebar and a destructive flow. Every control is a library
        component and nothing is styled outside the tokens. Save with an empty
        name, invite a teammate, filter the deployments, delete the project,
        then change the accent in the Playground and watch these screens follow.
      </PageHeader>
      <ProjectSettings />
      <DeploymentsExample />
      <SettingsExample />
    </>
  )
}
