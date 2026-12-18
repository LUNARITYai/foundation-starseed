import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ChevronsUpDown, Home, KeyRound, Settings, Users } from 'lucide-react'

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateMedia,
  EmptyStateTitle,
  Field,
  Heading,
  Input,
  Separator,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarItem,
  SidebarMenu,
  SidebarProvider,
  SidebarTrigger,
  Switch,
  Text,
  toast,
} from '@/components'

const NAV = [
  {
    label: 'Workspace',
    items: [
      { label: 'Overview', icon: Home },
      { label: 'Members', icon: Users },
    ],
  },
  {
    label: 'Project',
    items: [
      { label: 'API keys', icon: KeyRound },
      { label: 'Settings', icon: Settings, current: true },
    ],
  },
]

/** Project settings inside an app shell: sidebar, page, destructive flow. */
export function SettingsExample() {
  const timer = useRef<number | undefined>(undefined)
  const [name, setName] = useState('Starseed Cloud')
  const [saving, setSaving] = useState(false)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function save(event: FormEvent) {
    event.preventDefault()
    setSaving(true)
    timer.current = window.setTimeout(() => {
      setSaving(false)
      toast.success('Settings saved', {
        description: `${name.trim() || 'The project'} is up to date.`,
      })
    }, 900)
  }

  return (
    <div
      role="region"
      aria-label="Example: settings in an app shell"
      className="mt-10 overflow-hidden rounded-lg border border-border-strong"
    >
      <SidebarProvider className="min-h-[34rem]">
        <Sidebar aria-label="App sections">
          <SidebarHeader>
            <span className="truncate px-1 text-sm font-semibold tracking-tight">
              Starseed Cloud
            </span>
          </SidebarHeader>
          <SidebarContent>
            {NAV.map((group) => (
              <SidebarGroup key={group.label}>
                <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
                <SidebarMenu>
                  {group.items.map(({ label, icon: Icon, ...rest }) => (
                    <SidebarItem
                      key={label}
                      asChild
                      active={'current' in rest}
                      tooltip={label}
                    >
                      <a href="#/example">
                        <Icon aria-hidden />
                        <span>{label}</span>
                      </a>
                    </SidebarItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>
            ))}
          </SidebarContent>
        </Sidebar>

        <div className="grid min-w-0 flex-1 content-start gap-8 p-5 sm:p-8">
          <div className="flex items-start gap-3">
            <SidebarTrigger />
            <div className="grid gap-1">
              <Heading as="h2" size="h3">
                Project settings
              </Heading>
              <Text variant="small" tone="muted">
                Name, advanced options and what happens when you leave.
              </Text>
            </div>
          </div>

          <form onSubmit={save} className="grid max-w-xl gap-6">
            <Field label="Project name">
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </Field>

            <Collapsible className="grid gap-4">
              <CollapsibleTrigger className="flex items-center gap-2 justify-self-start">
                Advanced settings
                <ChevronsUpDown aria-hidden className="size-4" />
              </CollapsibleTrigger>
              <CollapsibleContent className="grid gap-4">
                <Field
                  label="Maintenance mode"
                  hint="Visitors see a notice instead of the app."
                  orientation="horizontal"
                >
                  <Switch />
                </Field>
              </CollapsibleContent>
            </Collapsible>

            <div>
              <Button type="submit" variant="accent" loading={saving}>
                {saving ? 'Saving' : 'Save changes'}
              </Button>
            </div>
          </form>

          <Separator />

          <section aria-labelledby="settings-example-keys" className="grid">
            <Heading as="h3" size="h5" id="settings-example-keys">
              API keys
            </Heading>
            <EmptyState className="rounded-lg border border-dashed border-border">
              <EmptyStateMedia>
                <KeyRound />
              </EmptyStateMedia>
              <EmptyStateTitle as="h4">No API keys yet</EmptyStateTitle>
              <EmptyStateDescription>
                Keys let scripts and CI act on behalf of this project.
              </EmptyStateDescription>
              <EmptyStateActions>
                <Button
                  variant="outline"
                  onClick={() => toast('Creating keys is a demo')}
                >
                  Create API key
                </Button>
              </EmptyStateActions>
            </EmptyState>
          </section>

          <Separator />

          <section className="grid max-w-xl gap-3">
            <Heading as="h3" size="h5">
              Danger zone
            </Heading>
            <div>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" size="sm">
                    Delete project
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete {name}?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This removes the project, its keys and its members. It
                      cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() =>
                        toast.error('Project deleted', {
                          description: 'This is a demo: nothing was removed.',
                        })
                      }
                    >
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </section>
        </div>
      </SidebarProvider>
    </div>
  )
}
