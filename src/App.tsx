import { lazy, Suspense, useEffect, useRef } from 'react'

import { Toaster, TooltipProvider } from '@/components'
import { cn } from '@/lib/utils'
import { Playground } from '@/showcase/playground/Playground'
import { PlaygroundProvider } from '@/showcase/playground/PlaygroundProvider'
import { documentTitle, useRoute } from '@/showcase/route'
import { Footer } from '@/showcase/ui/Footer'
import { Header } from '@/showcase/ui/Header'
import { gutter } from '@/showcase/ui/styles'
import { OverviewView } from '@/showcase/views/OverviewView'

// The overview is what most visitors land on; the heavier views (the component
// catalog pulls in every docs entry) load when first visited.
const ComponentsView = lazy(() =>
  import('@/showcase/views/ComponentsView').then((m) => ({
    default: m.ComponentsView,
  })),
)
const ExampleView = lazy(() =>
  import('@/showcase/views/ExampleView').then((m) => ({
    default: m.ExampleView,
  })),
)
const TokensView = lazy(() =>
  import('@/showcase/views/TokensView').then((m) => ({
    default: m.TokensView,
  })),
)

const VIEWS = {
  overview: OverviewView,
  components: ComponentsView,
  example: ExampleView,
  tokens: TokensView,
} as const

function App() {
  const { view, anchor } = useRoute()
  const mainRef = useRef<HTMLElement>(null)
  const firstRender = useRef(true)

  useEffect(() => {
    document.title = documentTitle(view)
  }, [view])

  // Hash navigation does not move focus or scroll the way a page load does, so
  // do it by hand: scroll to the anchor if there is one, otherwise to the top
  // and move focus to the new view's heading so screen readers announce it.
  useEffect(() => {
    const initial = firstRender.current
    firstRender.current = false

    const target = anchor ? document.getElementById(anchor) : null
    if (target) {
      target.scrollIntoView()
      return
    }
    window.scrollTo(0, 0)
    if (!initial) {
      mainRef.current
        ?.querySelector<HTMLElement>('h1')
        ?.focus({ preventScroll: true })
    }
  }, [view, anchor])

  const View = VIEWS[view]

  return (
    <PlaygroundProvider>
      <TooltipProvider>
        <a
          href="#main-content"
          onClick={(event) => {
            // A real hash link would be read as a route; focus <main> instead.
            event.preventDefault()
            mainRef.current?.focus()
          }}
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
        >
          Skip to content
        </a>
        <Header current={view} />
        <main
          id="main-content"
          ref={mainRef}
          tabIndex={-1}
          className={cn('mx-auto max-w-screen-2xl outline-none', gutter)}
        >
          <Suspense
            fallback={<div aria-busy="true" className="min-h-[70vh]" />}
          >
            <View />
          </Suspense>
        </main>
        <Footer />
        <Playground />
        <Toaster />
      </TooltipProvider>
    </PlaygroundProvider>
  )
}

export default App
