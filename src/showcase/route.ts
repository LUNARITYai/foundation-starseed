import { useSyncExternalStore } from 'react'

import { site } from '@/site'

export const VIEWS = [
  { id: 'overview', label: 'Overview', title: 'Overview' },
  { id: 'components', label: 'Components', title: 'Components' },
  { id: 'example', label: 'Example', title: 'Example' },
  { id: 'tokens', label: 'Tokens', title: 'Tokens' },
] as const

export type ViewId = (typeof VIEWS)[number]['id']

export interface Route {
  view: ViewId
  /** Optional in-page target, e.g. `#/components/dialog` scrolls to `dialog`. */
  anchor: string | null
}

const isView = (value: string): value is ViewId =>
  VIEWS.some((view) => view.id === value)

/**
 * `#/components/dialog` -> { view: 'components', anchor: 'dialog' }.
 * Anything unknown falls back to the overview so a stale link never dead-ends.
 */
export function parseHash(hash: string): Route {
  const [view = '', anchor = ''] = hash.replace(/^#\/?/, '').split('/')
  return {
    view: isView(view) ? view : 'overview',
    anchor: isView(view) && anchor ? decodeURIComponent(anchor) : null,
  }
}

export function hrefFor(view: ViewId, anchor?: string): string {
  return anchor ? `#/${view}/${encodeURIComponent(anchor)}` : `#/${view}`
}

export function documentTitle(view: ViewId): string {
  const { title } = VIEWS.find((v) => v.id === view)!
  return view === 'overview' ? site.name : `${title} · ${site.name}`
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

// A string snapshot keeps useSyncExternalStore stable; parse after reading.
const getSnapshot = () => window.location.hash
const getServerSnapshot = () => ''

/** Current route, derived from `location.hash` (survives reloads and deep links). */
export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const { view, anchor } = parseHash(hash)
  return { view, anchor }
}
