import { ArrowUpRight } from 'lucide-react'

import { cn } from '@/lib/utils'
import { GITHUB_URL, LUNARITY_URL, STORYBOOK_URL } from '../links'
import { eyebrow, gutter } from './styles'

const link =
  'rounded-sm outline-none transition-colors duration-fast hover:text-accent-strong focus-visible:ring-2 focus-visible:ring-ring'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border-strong">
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
          <span aria-hidden className="mx-2">
            /
          </span>
          <span className="whitespace-nowrap">© 2026</span>
          <span aria-hidden className="mx-2">
            /
          </span>
          <span className="whitespace-nowrap">
            Built by{' '}
            <a href={LUNARITY_URL} className={cn(link, 'text-foreground')}>
              LUNARITY
              <ArrowUpRight aria-hidden className="ml-1 inline size-3" />
            </a>
          </span>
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
