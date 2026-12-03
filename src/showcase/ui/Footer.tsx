import { ArrowUpRight } from 'lucide-react'

import { Button, Heading, Text } from '@/components'
import { cn } from '@/lib/utils'
import { GITHUB_URL, LUNARITY_URL, STORYBOOK_URL } from '../links'
import { eyebrow, gutter } from './styles'

const link =
  'rounded-sm outline-none transition-colors duration-fast hover:text-accent-strong focus-visible:ring-2 focus-visible:ring-ring'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border-strong">
      <section aria-labelledby="studio-credit" className="border-b">
        <div
          className={cn(
            'mx-auto flex max-w-screen-2xl flex-wrap items-end justify-between gap-8 py-16',
            gutter,
          )}
        >
          <div className="space-y-3">
            <Text variant="label">Designed and built by</Text>
            <Heading id="studio-credit" size="h2">
              LUNARITY
            </Heading>
            <Text tone="muted">AI-native Software Engineering Studio</Text>
          </div>
          <Button asChild variant="outline">
            <a href={LUNARITY_URL}>
              lunarity.ai
              <ArrowUpRight aria-hidden />
            </a>
          </Button>
        </div>
      </section>
      <div
        className={cn(
          'mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8',
          gutter,
          eyebrow,
        )}
      >
        <p>
          <span className="text-foreground">Foundation Starseed</span>
          <span aria-hidden className="mx-2">
            /
          </span>
          MIT
        </p>
        <nav aria-label="Project links" className="flex gap-6">
          <a href={GITHUB_URL} className={link}>
            GitHub
          </a>
          {STORYBOOK_URL && (
            <a href={STORYBOOK_URL} className={link}>
              Storybook
            </a>
          )}
        </nav>
      </div>
    </footer>
  )
}
