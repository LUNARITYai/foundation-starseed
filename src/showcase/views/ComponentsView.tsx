import { useState } from 'react'

import { Field, Switch } from '@/components'
import { cn } from '@/lib/utils'
import {
  docId,
  docs,
  docsByGroup,
  usedLibraryNames,
  type ComponentDoc,
} from '../registry'
import { hrefFor } from '../route'
import { CodeBlock } from '../ui/CodeBlock'
import { InlineCode } from '../ui/InlineCode'
import { PageHeader, Section } from '../ui/Page'
import { Specimen } from '../ui/Specimen'
import { eyebrow } from '../ui/styles'

function formatImport(names: string[], from: string): string {
  const line = `import { ${names.join(', ')} } from '${from}'`
  return line.length <= 72
    ? line
    : `import {\n${names.map((name) => `  ${name},`).join('\n')}\n} from '${from}'`
}

/** The import statement for a component family, derived from its examples. */
function importLines(doc: ComponentDoc): string {
  const used = new Set<string>()
  for (const example of doc.examples) usedLibraryNames(example.render(), used)
  const own =
    doc.imports ?? [...used].filter((name) => name.startsWith(doc.name))
  const lines = [formatImport(own, '@/components')]
  if (doc.icons?.length) lines.push(formatImport(doc.icons, 'lucide-react'))
  return lines.join('\n')
}

function Index() {
  return (
    <nav
      aria-label="Component index"
      className="grid gap-x-8 gap-y-8 border-t border-border-strong py-10 sm:grid-cols-2 lg:grid-cols-4"
    >
      {docsByGroup.map(({ group, docs: members }) => (
        <div key={group} className="grid content-start gap-3">
          <h2 className={cn(eyebrow, 'text-foreground')}>
            {group}
            <span className="ml-2 text-muted-foreground">{members.length}</span>
          </h2>
          <ul className="grid gap-1.5 text-sm">
            {members.map((doc) => (
              <li key={doc.name}>
                <a
                  href={hrefFor('components', docId(doc))}
                  className="rounded-sm text-muted-foreground outline-none transition-colors duration-fast hover:text-accent-strong focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {doc.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}

function Toolbar({
  showCode,
  setShowCode,
  split,
  setSplit,
}: {
  showCode: boolean
  setShowCode: (value: boolean) => void
  split: boolean
  setSplit: (value: boolean) => void
}) {
  return (
    <div
      role="group"
      aria-label="Display options"
      className="flex flex-wrap gap-x-8 gap-y-3 border-t border-border-strong py-6"
    >
      <Field label="Show all code" orientation="horizontal">
        <Switch checked={showCode} onCheckedChange={setShowCode} />
      </Field>
      <Field label="Light and dark side by side" orientation="horizontal">
        <Switch checked={split} onCheckedChange={setSplit} />
      </Field>
    </div>
  )
}

function ComponentSection({
  doc,
  index,
  showCode,
  split,
}: {
  doc: ComponentDoc
  index: number
  showCode: boolean
  split: boolean
}) {
  return (
    <Section
      id={docId(doc)}
      index={String(index + 1).padStart(2, '0')}
      title={doc.name}
      level={3}
    >
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
        <p className="max-w-[62ch] text-base">
          <InlineCode>{doc.summary}</InlineCode>
        </p>
        <CodeBlock
          code={importLines(doc)}
          label={`${doc.name} import`}
          className="rounded-md border border-border"
        />
        {doc.a11y && (
          <p className="flex max-w-[70ch] gap-4 text-sm text-muted-foreground">
            <span className={cn(eyebrow, 'mt-0.5 shrink-0 text-foreground')}>
              A11y
            </span>
            <span>
              <InlineCode>{doc.a11y}</InlineCode>
            </span>
          </p>
        )}
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
          {doc.examples.map((example) => (
            <Specimen
              // A new default re-mounts the specimen, which is how the global
              // "show all code" switch reaches each one.
              key={`${example.title}-${showCode}`}
              example={example}
              defaultOpen={showCode}
              split={split}
            />
          ))}
        </div>
      </div>
    </Section>
  )
}

export function ComponentsView() {
  const [showCode, setShowCode] = useState(false)
  const [split, setSplit] = useState(false)

  return (
    <>
      <PageHeader
        index="02"
        label="Components"
        title="Every component, every state"
      >
        {docs.length} components in {docsByGroup.length} groups. Each specimen
        is live, and the code beside it is generated from what you see, so the
        two cannot drift apart.
      </PageHeader>

      <Index />
      <Toolbar
        showCode={showCode}
        setShowCode={setShowCode}
        split={split}
        setSplit={setSplit}
      />

      {docsByGroup.map(({ group, docs: members }, groupIndex) => (
        <div key={group} id={group.toLowerCase().replace(/\s+/g, '-')}>
          <div className="flex items-baseline justify-between gap-4 border-t border-border-strong pb-2 pt-14">
            <h2 className="text-3xl font-semibold tracking-tighter sm:text-4xl">
              {group}
            </h2>
            <p className={eyebrow}>
              {String(groupIndex + 1).padStart(2, '0')} /{' '}
              {String(docsByGroup.length).padStart(2, '0')}
            </p>
          </div>
          {members.map((doc) => (
            <ComponentSection
              key={doc.name}
              doc={doc}
              index={docs.indexOf(doc)}
              showCode={showCode}
              split={split}
            />
          ))}
        </div>
      ))}
    </>
  )
}
