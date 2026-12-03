import { useState, useSyncExternalStore } from 'react'
import { Button } from '@/components'
import { durations, easings, stepOf, type DesignToken } from './data'

const query = '(prefers-reduced-motion: reduce)'

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query)
      media.addEventListener('change', onChange)
      return () => media.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** `cubic-bezier(0.4, 0, 0.2, 1)` -> [0.4, 0, 0.2, 1] */
function bezierPoints(value: string): [number, number, number, number] | null {
  const numbers = value.match(/-?\d*\.?\d+/g)?.map(Number)
  return numbers?.length === 4
    ? [numbers[0], numbers[1], numbers[2], numbers[3]]
    : null
}

function Curve({ token }: { token: DesignToken }) {
  const points = bezierPoints(token.value)
  if (!points) return null
  const [x1, y1, x2, y2] = points
  const size = 56
  const at = (x: number, y: number) => `${x * size},${size - y * size}`
  return (
    <svg
      viewBox={`-4 -4 ${size + 8} ${size + 8}`}
      className="size-14 shrink-0 overflow-visible text-foreground"
      aria-hidden
    >
      <rect width={size} height={size} fill="none" className="stroke-border" />
      <path
        d={`M${at(0, 0)} C${at(x1, y1)} ${at(x2, y2)} ${at(1, 1)}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
      />
    </svg>
  )
}

function Track({
  token,
  playing,
  duration,
  easing,
  label,
  detail,
}: {
  token: DesignToken
  playing: boolean
  duration: string
  easing: string
  label: string
  detail: string
}) {
  return (
    <div className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] items-center gap-x-4 border-t border-border py-3 sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)]">
      <p className="font-mono text-xs text-muted-foreground">
        <span className="text-foreground">{label}</span>
        <span className="block">{detail}</span>
      </p>
      <div className="flex items-center gap-4">
        {/* Fixed width so every track starts at the same x. */}
        <div className="size-14 shrink-0">
          {token.type === 'cubicBezier' && <Curve token={token} />}
        </div>
        <div className="relative h-6 min-w-0 flex-1 border-b border-border">
          <span
            aria-hidden
            className="absolute bottom-0 left-0 size-3 rounded-full bg-accent-strong"
            style={{
              left: playing ? 'calc(100% - 0.75rem)' : '0%',
              transition: `left ${duration} ${easing}`,
            }}
          />
        </div>
      </div>
    </div>
  )
}

/** Durations and easings. Press play to see each one run. */
export function MotionScale() {
  const [playing, setPlaying] = useState(false)
  const reduced = usePrefersReducedMotion()
  const defaultEasing = 'var(--ds-motion-easing-default)'
  const slow = 'var(--ds-motion-duration-slower)'

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setPlaying((value) => !value)}
        >
          {playing ? 'Play back' : 'Play'}
        </Button>
        <p className="text-sm text-muted-foreground">
          {reduced
            ? 'Reduced motion is on, so transitions are instant. That is the system respecting your setting.'
            : 'Durations use the default easing. Easings use the slowest duration.'}
        </p>
      </div>
      <div>
        {durations.map((token) => (
          <Track
            key={token.name}
            token={token}
            playing={playing}
            duration={`var(${token.cssVar})`}
            easing={defaultEasing}
            label={`duration-${stepOf(token)}`}
            detail={token.value}
          />
        ))}
        {easings.map((token) => (
          <Track
            key={token.name}
            token={token}
            playing={playing}
            duration={slow}
            easing={`var(${token.cssVar})`}
            label={`ease-${stepOf(token)
              .replace(/([A-Z])/g, '-$1')
              .toLowerCase()}`}
            detail={token.value.replace('cubic-bezier', '')}
          />
        ))}
      </div>
    </div>
  )
}
