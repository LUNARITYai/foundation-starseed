import {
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
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Container,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Field,
  Input,
  Separator,
  Skeleton,
  Stack,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  ThemeToggle,
  Toaster,
  toast,
} from '@/components'

const alertVariants = [
  'default',
  'info',
  'success',
  'warning',
  'destructive',
] as const

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <Stack gap={4} role="group" aria-label={title}>
      <h2 className="font-mono text-xs uppercase tracking-label text-muted-foreground">
        {title}
      </h2>
      {children}
    </Stack>
  )
}

function App() {
  return (
    <Container className="py-12">
      <Stack gap={10}>
        <Stack direction="row" gap={4} align="start" justify="between">
          <Stack gap={2}>
            <h1 className="text-4xl font-semibold tracking-tight">
              Foundation Starseed
            </h1>
            <p className="text-muted-foreground">
              Design system component listing
            </p>
          </Stack>
          <ThemeToggle />
        </Stack>

        <Section title="Buttons">
          <Stack direction="row" gap={3} wrap>
            <Button>Primary</Button>
            <Button variant="accent">Accent</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
            <Button loading>Saving</Button>
          </Stack>
        </Section>

        <Section title="Badges">
          <Stack direction="row" gap={3} wrap>
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="info">Info</Badge>
          </Stack>
        </Section>

        <Section title="Form">
          <Stack gap={4} className="max-w-sm">
            <Field label="Name" hint="Shown in the sidebar.">
              <Input placeholder="Starseed" />
            </Field>
            <Field label="Email" required error="Enter a valid email address.">
              <Input type="email" defaultValue="not-an-email" />
            </Field>
            <Field label="Notes">
              <Textarea />
            </Field>
            <Field label="Send me updates" orientation="horizontal">
              <Checkbox />
            </Field>
            <Field label="Public profile" orientation="horizontal">
              <Switch />
            </Field>
          </Stack>
        </Section>

        <Section title="Tabs">
          <Tabs defaultValue="account" className="max-w-md">
            <TabsList aria-label="Settings">
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="members">Members</TabsTrigger>
              <TabsTrigger value="billing">Billing</TabsTrigger>
            </TabsList>
            <TabsContent value="account">Account settings.</TabsContent>
            <TabsContent value="members">Members and roles.</TabsContent>
            <TabsContent value="billing">Plans and invoices.</TabsContent>
          </Tabs>
        </Section>

        <Section title="Card">
          <Card className="max-w-sm">
            <CardHeader>
              <CardTitle>Project setup</CardTitle>
              <CardDescription>Your design system is ready.</CardDescription>
            </CardHeader>
            <CardContent>
              <Stack direction="row" gap={3} align="center">
                <Avatar>
                  <AvatarFallback>KO</AvatarFallback>
                </Avatar>
                <Separator orientation="vertical" className="h-6" />
                <Stack gap={2} className="flex-1" aria-busy="true">
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-2/3" />
                </Stack>
              </Stack>
            </CardContent>
            <CardFooter className="gap-2">
              <Button size="sm" onClick={() => toast.success('Started')}>
                Get started
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="sm" variant="outline">
                    More
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Rename</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem destructive>Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardFooter>
          </Card>
        </Section>

        <Section title="Alerts">
          <Stack gap={3} className="max-w-xl">
            {alertVariants.map((variant) => (
              <Alert key={variant} variant={variant}>
                <AlertTitle className="capitalize">{variant}</AlertTitle>
                <AlertDescription>
                  A short message in the {variant} style.
                </AlertDescription>
              </Alert>
            ))}
          </Stack>
        </Section>
      </Stack>
      <Toaster />
    </Container>
  )
}

export default App
