import { useEffect, useRef, useState } from 'react'
import { Check, Copy, RotateCcw, X } from 'lucide-react'

import { Button, Field, Input, Switch, toast } from '@/components'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'
import { eyebrow } from '../ui/styles'
import { normalizeHex } from '@/lib/color'
import { usePlayground } from './context'
import { ACCENT_PRESETS, RADIUS_RANGE, overridesToJson } from './overrides'

export const PLAYGROUND_PANEL_ID = 'playground-panel'

function AccentSwatches() {
  const { accent, setAccent } = usePlayground()
  return (
    <div role="radiogroup" aria-label="Accent presets" className="flex gap-2">
      {ACCENT_PRESETS.map((preset) => {
        const selected = preset.value === accent
        return (
          <button
            key={preset.value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={preset.name}
            title={preset.name}
            onClick={() => setAccent(preset.value)}
            style={{ backgroundColor: preset.value }}
            className={cn(
              'relative size-8 cursor-pointer rounded-md border border-foreground/20 transition-transform duration-fast hover:scale-105',
              'outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
              selected &&
                'ring-2 ring-foreground ring-offset-2 ring-offset-background',
            )}
          >
            {selected && (
              <Check
                aria-hidden
                className="absolute inset-0 m-auto size-4 text-black mix-blend-multiply"
              />
            )}
          </button>
        )
      })}
    </div>
  )
}

function CustomAccent() {
  const { accent, setAccent } = usePlayground()
  const [draft, setDraft] = useState(accent)
  const [seen, setSeen] = useState(accent)
  // Follow outside changes (presets, reset) without fighting the user's typing.
  if (accent !== seen) {
    setSeen(accent)
    if (normalizeHex(draft) !== accent) setDraft(accent)
  }
  const invalid = normalizeHex(draft) === null

  return (
    <Field
      label="Custom color"
      error={invalid ? 'Use a hex value like #19c3d6.' : undefined}
    >
      {(control) => (
        <div className="flex items-center gap-2">
          <input
            type="color"
            aria-label="Pick a custom accent color"
            value={accent}
            onChange={(event) => setAccent(event.target.value)}
            className="size-10 shrink-0 cursor-pointer rounded-md border border-input bg-transparent p-1 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          />
          <Input
            {...control}
            value={draft}
            spellCheck={false}
            autoComplete="off"
            className="font-mono uppercase"
            onChange={(event) => {
              setDraft(event.target.value)
              setAccent(event.target.value)
            }}
          />
        </div>
      )}
    </Field>
  )
}

function RadiusControl() {
  const { radius, setRadius } = usePlayground()
  return (
    <Field label="Radius">
      {(control) => (
        <div className="flex items-center gap-3">
          <input
            {...control}
            type="range"
            min={RADIUS_RANGE.min}
            max={RADIUS_RANGE.max}
            step={1}
            value={radius}
            onChange={(event) => setRadius(Number(event.target.value))}
            className="h-10 min-w-0 flex-1 cursor-pointer accent-[var(--ds-color-accent-strong)] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          />
          <output
            htmlFor={control.id}
            className="w-12 text-right font-mono text-sm tabular-nums"
          >
            {radius}px
          </output>
        </div>
      )}
    </Field>
  )
}

/**
 * Non-modal side panel (bottom sheet on small screens). It deliberately has no
 * overlay: the page behind is the preview, so you watch it change.
 */
export function Playground() {
  const { open, setOpen, overrides, reset } = usePlayground()
  const { theme, setTheme } = useTheme()
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    const panel = panelRef.current
    panel?.focus()
    return () => {
      // Hand focus back to the header trigger when the panel closes.
      document
        .querySelector<HTMLElement>(`[aria-controls="${PLAYGROUND_PANEL_ID}"]`)
        ?.focus()
    }
  }, [open])

  if (!open) return null

  const json = overridesToJson(overrides, theme)

  async function copy() {
    try {
      await navigator.clipboard.writeText(json)
      toast.success('Overrides copied', {
        description: 'Paste them into your token source or a :root block.',
      })
    } catch {
      toast.error('Could not copy', {
        description: 'Select the JSON in the panel instead.',
      })
    }
  }

  return (
    <section
      ref={panelRef}
      id={PLAYGROUND_PANEL_ID}
      aria-labelledby="playground-title"
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false)
      }}
      className={cn(
        'fixed inset-x-0 bottom-0 z-30 max-h-[58dvh] overflow-y-auto overscroll-contain border-t border-border-strong bg-background outline-none',
        'animate-in fade-in-0 slide-in-from-bottom-4 [animation-duration:var(--ds-motion-duration-slow)]',
        'lg:inset-x-auto lg:bottom-0 lg:right-0 lg:top-14 lg:max-h-none lg:w-88 lg:border-l lg:border-t-0 lg:slide-in-from-right-4 lg:slide-in-from-bottom-0',
      )}
    >
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <h2 id="playground-title" className={cn(eyebrow, 'text-foreground')}>
          <span
            aria-hidden
            className="mr-2 inline-block size-1.5 rounded-full bg-accent-strong align-middle"
          />
          Playground
        </h2>
        <Button
          variant="ghost"
          size="sm"
          className="size-8 px-0"
          aria-label="Close playground"
          onClick={() => setOpen(false)}
        >
          <X aria-hidden />
        </Button>
      </div>

      <div className="grid gap-6 px-5 py-5">
        <p className="text-sm text-muted-foreground">
          Two variables on{' '}
          <code className="font-mono text-xs">&lt;html&gt;</code> re-theme every
          component. Changes apply to the page behind this panel and are saved
          in this browser.
        </p>

        <Field label="Dark theme" orientation="horizontal">
          <Switch
            checked={theme === 'dark'}
            onCheckedChange={(on) => setTheme(on ? 'dark' : 'light')}
          />
        </Field>

        <div className="grid gap-3">
          <span className={eyebrow}>Accent</span>
          <AccentSwatches />
          <CustomAccent />
        </div>

        <RadiusControl />

        <div className="grid gap-2">
          <span className={eyebrow}>Overrides</span>
          <pre
            tabIndex={0}
            aria-label="Current overrides as JSON"
            className="overflow-x-auto rounded-md border border-border bg-muted p-3 font-mono text-xs leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {json}
          </pre>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={reset}>
            <RotateCcw aria-hidden />
            Reset
          </Button>
          <Button className="flex-1" onClick={copy}>
            <Copy aria-hidden />
            Copy JSON
          </Button>
        </div>
      </div>
    </section>
  )
}
