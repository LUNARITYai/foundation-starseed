import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'

import {
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Checkbox,
  Field,
  Input,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Stack,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components'
import { semanticColor, tokenCounts } from '@/docs/tokens/data'
import { cn } from '@/lib/utils'
import { site } from '@/site'
import { usePlayground } from '../playground/context'
import { docCount, groupCount } from '../registry/count'
import { hrefFor } from '../route'
import { Section } from '../ui/Page'
import { eyebrow } from '../ui/styles'

/** `{palette.neutral.950}` -> `var(--ds-palette-neutral-950)` */
const asVar = (reference: string | null) =>
  reference
    ? `var(--ds-${reference.replace(/[{}]/g, '').replaceAll('.', '-')})`
    : '…'

function Hero() {
  const { setOpen } = usePlayground()

  return (
    <section
      aria-labelledby="hero-title"
      className="grid gap-8 pb-14 pt-14 sm:pb-20 sm:pt-24 lg:pt-32"
    >
      <p className={eyebrow}>
        <span className="text-foreground">01</span>
        <span aria-hidden className="mx-2">
          /
        </span>
        {site.name}
      </p>
      <h1
        id="hero-title"
        tabIndex={-1}
        className="max-w-[12ch] text-[clamp(3.25rem,11vw,8.5rem)] font-semibold leading-[0.9] tracking-tighter text-balance outline-none"
      >
        Design decisions, as code.
      </h1>
      <p className="max-w-[54ch] text-lg text-muted-foreground sm:text-xl">
        Tokens in JSON become themes, Tailwind utilities and accessible React
        components. Change one variable and every view re-themes, live.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button variant="accent" size="lg" onClick={() => setOpen(true)}>
          Open the playground
        </Button>
        <Button asChild variant="outline" size="lg">
          <a href={hrefFor('components')}>
            Browse components
            <ArrowRight aria-hidden />
          </a>
        </Button>
      </div>
    </section>
  )
}

function Stats() {
  const stats = [
    { value: docCount, label: 'Components' },
    { value: tokenCounts.primitives + tokenCounts.semantic, label: 'Tokens' },
    { value: tokenCounts.themes, label: 'Themes' },
    { value: 'AA', label: 'Contrast, measured' },
  ]
  return (
    <dl className="grid grid-cols-2 border-t border-border-strong lg:grid-cols-4">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={cn(
            'grid gap-2 py-6 sm:py-8',
            i % 2 === 1 && 'border-l border-border pl-5 lg:pl-8',
            i > 0 && 'lg:border-l lg:border-border lg:pl-8',
            i >= 2 && 'border-t border-border lg:border-t-0',
          )}
        >
          <dd className="text-5xl font-semibold leading-none tracking-tighter sm:text-6xl">
            {stat.value}
          </dd>
          <dt className={eyebrow}>{stat.label}</dt>
        </div>
      ))}
    </dl>
  )
}

function PipelineStep({
  step,
  title,
  where,
  last,
  children,
}: {
  step: number
  title: string
  where: string
  last?: boolean
  children: ReactNode
}) {
  return (
    <li className="relative grid content-start gap-4 rounded-lg border border-border p-5">
      <div className="grid gap-1">
        <p className={eyebrow}>
          <span className="text-foreground">
            {String(step).padStart(2, '0')}
          </span>
        </p>
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <p className="font-mono text-xs text-muted-foreground">{where}</p>
      </div>
      <div className="min-w-0 rounded-md bg-muted p-3 font-mono text-xs leading-relaxed">
        {children}
      </div>
      {!last && (
        <ArrowRight
          aria-hidden
          className="absolute -bottom-[1.6rem] left-1/2 size-4 -translate-x-1/2 rotate-90 text-muted-foreground lg:-right-[1.65rem] lg:bottom-auto lg:left-auto lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0 lg:rotate-0"
        />
      )}
    </li>
  )
}

/** One real token followed through every stage, read from the generated data. */
function Pipeline() {
  const primary = semanticColor('primary')
  const reference = primary?.light.reference ?? null
  const source = reference ?? '{palette.neutral.950}'

  return (
    <ol className="grid gap-12 lg:grid-cols-5 lg:gap-9">
      <PipelineStep
        step={1}
        title="Tokens"
        where="tokens/src/semantic/light.json"
      >
        <span className="text-muted-foreground">"primary": {'{'}</span>
        <br />
        <span className="ml-3 block break-words">"$value": "{source}"</span>
        <span className="text-muted-foreground">{'}'}</span>
      </PipelineStep>
      <PipelineStep step={2} title="Style Dictionary" where="pnpm tokens:build">
        <span className="text-muted-foreground">
          resolves references, emits
        </span>
        <br />
        css · js · d.ts
        <br />
        light + dark
      </PipelineStep>
      <PipelineStep step={3} title="CSS variables" where="tokens/build/css">
        <span className="break-words">
          {primary?.cssVar}: {asVar(reference)};
        </span>
        <br />
        <span className="mt-2 block break-words text-muted-foreground">
          [data-theme='dark'] overrides it
        </span>
      </PipelineStep>
      <PipelineStep
        step={4}
        title="Tailwind theme"
        where="src/styles/globals.css"
      >
        <span className="break-words">
          --color-primary: var({primary?.cssVar});
        </span>
        <br />
        <span className="mt-2 block text-muted-foreground">→ bg-primary</span>
      </PipelineStep>
      <PipelineStep
        step={5}
        title="Component"
        where="src/components/ui/Button.tsx"
        last
      >
        <span className="block break-words text-muted-foreground">
          'bg-primary text-primary-foreground'
        </span>
        <Button size="sm" className="mt-3 w-full">
          Primary
        </Button>
      </PipelineStep>
    </ol>
  )
}

function Cell({
  title,
  to,
  children,
}: {
  title: string
  to: string
  children: ReactNode
}) {
  return (
    <div className="grid content-between gap-6 rounded-lg border border-border p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className={cn(eyebrow, 'text-foreground')}>{title}</h3>
        <a
          href={hrefFor('components', to)}
          aria-label={`${title} in the component catalog`}
          className="rounded-sm text-muted-foreground outline-none transition-colors duration-fast hover:text-accent-strong focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowRight aria-hidden className="size-4" />
        </a>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  )
}

/** A small grid of live components. Everything here is the real library. */
function Teaser() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Cell title="Button" to="button">
        <Stack direction="row" gap={2} wrap>
          <Button size="sm">Primary</Button>
          <Button size="sm" variant="outline">
            Outline
          </Button>
          <Button size="sm" variant="ghost">
            Ghost
          </Button>
        </Stack>
      </Cell>
      <Cell title="Badge" to="badge">
        <Stack direction="row" gap={2} wrap>
          <Badge>New</Badge>
          <Badge variant="outline">Beta</Badge>
          <Badge variant="success">Live</Badge>
          <Badge variant="warning">Slow</Badge>
        </Stack>
      </Cell>
      <Cell title="Tabs" to="tabs">
        <Tabs defaultValue="a">
          <TabsList aria-label="Teaser tabs">
            <TabsTrigger value="a">Design</TabsTrigger>
            <TabsTrigger value="b">Code</TabsTrigger>
            <TabsTrigger value="c">Ship</TabsTrigger>
          </TabsList>
          <TabsContent value="a" className="text-sm text-muted-foreground">
            Tokens first.
          </TabsContent>
          <TabsContent value="b" className="text-sm text-muted-foreground">
            Components second.
          </TabsContent>
          <TabsContent value="c" className="text-sm text-muted-foreground">
            Docs for free.
          </TabsContent>
        </Tabs>
      </Cell>
      <Cell title="Field" to="field">
        <Field label="Email" hint="We never share it.">
          <Input type="email" placeholder="you@example.com" />
        </Field>
      </Cell>
      <Cell title="Controls" to="switch">
        <Stack gap={3}>
          <Field label="Notifications" orientation="horizontal">
            <Switch defaultChecked />
          </Field>
          <Field label="Weekly digest" orientation="horizontal">
            <Checkbox defaultChecked />
          </Field>
          <RadioGroup
            defaultValue="b"
            aria-label="Density"
            className="grid-flow-col justify-start gap-5"
          >
            <Field label="Cozy" orientation="horizontal">
              <RadioGroupItem value="a" />
            </Field>
            <Field label="Compact" orientation="horizontal">
              <RadioGroupItem value="b" />
            </Field>
          </RadioGroup>
        </Stack>
      </Cell>
      <Cell title="Alert" to="alert">
        <Alert variant="info">
          <AlertTitle>Heads up</AlertTitle>
          <AlertDescription>Status is an icon and a border.</AlertDescription>
        </Alert>
      </Cell>
      <Cell title="Avatar" to="avatar">
        <Stack direction="row" gap={2}>
          {['AL', 'GH', 'AT', 'KJ'].map((initials) => (
            <Avatar key={initials}>
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          ))}
        </Stack>
      </Cell>
      <Cell title="Progress" to="progress">
        <Stack gap={3}>
          <Progress value={68} aria-label="Storage used" />
          <p className="font-mono text-xs text-muted-foreground">68 / 100 GB</p>
        </Stack>
      </Cell>
      <Cell title="Heading" to="heading">
        <p className="text-4xl font-semibold leading-none tracking-tighter">
          Aa<span className="text-accent-strong">.</span>
        </p>
      </Cell>
    </div>
  )
}

const PRINCIPLES = [
  {
    title: 'Two layers of tokens',
    body: 'Primitives hold values, semantic tokens give them roles. Components only know roles, so a theme is a second set of values.',
  },
  {
    title: 'One knob, many steps',
    body: 'The accent scale and the radius steps derive from a single variable each, so re-theming at runtime is one assignment.',
  },
  {
    title: 'Accessible by default',
    body: 'Radix behavior, visible focus, measured contrast and a test with axe for every interactive component.',
  },
  {
    title: 'Documented from source',
    body: 'Specimens, code and token tables are generated from the library and the token build, so docs cannot drift.',
  },
]

export function OverviewView() {
  return (
    <>
      <Hero />
      <Stats />

      <Section
        index="A"
        title="Pipeline"
        note="Follow one token, color.primary, from a JSON file to a rendered button."
        layout="stacked"
      >
        <Pipeline />
      </Section>

      <Section
        index="B"
        title="At a glance"
        note={`${docCount} components in ${groupCount} groups. These are the real thing, not screenshots.`}
        layout="stacked"
      >
        <Teaser />
      </Section>

      <Section index="C" title="Principles" layout="stacked">
        <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((principle) => (
            <div key={principle.title} className="grid content-start gap-2">
              <dt className="text-base font-semibold tracking-tight">
                {principle.title}
              </dt>
              <dd className="text-sm text-muted-foreground">
                {principle.body}
              </dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  )
}
