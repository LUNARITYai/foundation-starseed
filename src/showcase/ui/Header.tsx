import { SlidersHorizontal, Sparkle } from 'lucide-react'

import { Button, ThemeToggle } from '@/components'
import { currentBar } from '@/lib/styles'
import { cn } from '@/lib/utils'
import { site } from '@/site'
import { GithubMark } from './GithubMark'
import { usePlayground } from '../playground/context'
import { PLAYGROUND_PANEL_ID } from '../playground/Playground'
import { STORYBOOK_URL } from '../links'
import { VIEWS, hrefFor, type ViewId } from '../route'
import { gutter } from './styles'

function Wordmark() {
  return (
    <a
      href={hrefFor('overview')}
      className="flex items-center gap-2 rounded-sm text-sm font-semibold tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <Sparkle aria-hidden className="size-4 fill-foreground" />
      <span className="sm:hidden">{site.shortName}</span>
      <span className="hidden sm:inline">{site.name}</span>
    </a>
  )
}

function Nav({ current }: { current: ViewId }) {
  return (
    <nav
      aria-label="Primary"
      className="order-last -mb-px flex w-full justify-between gap-4 border-t border-border sm:justify-start sm:gap-8 md:order-none md:w-auto md:border-t-0"
    >
      {VIEWS.map((view) => {
        const active = view.id === current
        return (
          <a
            key={view.id}
            href={hrefFor(view.id)}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'relative flex h-11 items-center rounded-sm font-mono text-xs uppercase tracking-label outline-none transition-colors duration-fast md:h-14',
              'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset',
              currentBar,
              'after:bottom-0 after:opacity-0 after:transition-opacity after:duration-fast',
              active
                ? 'text-foreground after:opacity-100'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {view.label}
          </a>
        )
      })}
    </nav>
  )
}

export function Header({ current }: { current: ViewId }) {
  const { open, setOpen } = usePlayground()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div
        className={cn(
          'mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-x-6 md:h-14 md:flex-nowrap',
          gutter,
        )}
      >
        <div className="flex h-12 items-center md:h-14">
          <Wordmark />
        </div>
        <Nav current={current} />
        <div className="flex items-center gap-1">
          {STORYBOOK_URL && (
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
            >
              <a href={STORYBOOK_URL}>Storybook</a>
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            aria-expanded={open}
            aria-controls={PLAYGROUND_PANEL_ID}
            onClick={() => setOpen(!open)}
            className="mr-1"
          >
            <SlidersHorizontal aria-hidden />
            Playground
          </Button>
          <Button asChild variant="ghost" size="sm" className="size-8 px-0">
            <a href={site.repositoryUrl} aria-label="GitHub repository">
              <GithubMark />
            </a>
          </Button>
          <ThemeToggle size="sm" className="size-8 px-0" />
        </div>
      </div>
    </header>
  )
}
