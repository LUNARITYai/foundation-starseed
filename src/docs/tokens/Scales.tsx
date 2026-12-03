import { eyebrow } from '../styles'
import {
  radiusBase,
  radiusSteps,
  shadowScale,
  spacingScale,
  stepOf,
  toPx,
} from './data'

/** Spacing steps as bars drawn at their real size. */
export function SpacingScale() {
  return (
    <div className="grid">
      {spacingScale.map((token) => {
        const step = stepOf(token)
        return (
          <div
            key={token.name}
            className="grid grid-cols-[3rem_5.5rem_minmax(0,1fr)] items-center gap-x-4 border-t border-border py-2.5 font-mono text-xs"
          >
            <span className="text-foreground">{step}</span>
            <span className="text-muted-foreground">
              {toPx(token.value)}px · {token.value}
            </span>
            <span
              aria-hidden
              className="h-3 max-w-full rounded-sm bg-accent-strong"
              style={{ width: `var(${token.cssVar})` }}
            />
          </div>
        )
      })}
    </div>
  )
}

/** Radius steps. All but none/full derive from --ds-radius-base. */
export function RadiusScale() {
  return (
    <div className="grid gap-5">
      <p className="max-w-[64ch] text-sm text-muted-foreground">
        Base is{' '}
        <code className="font-mono text-xs text-foreground">
          {radiusBase?.cssVar}
        </code>{' '}
        ({radiusBase?.value}). Every step except none and full is a multiple of
        it, so one variable re-rounds the whole system. Try the Playground
        slider.
      </p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
        {radiusSteps.map((token) => {
          const step = stepOf(token)
          return (
            <div key={token.name} className="grid gap-3">
              <div
                aria-hidden
                className="aspect-square border border-foreground bg-muted"
                style={{ borderRadius: `var(${token.cssVar})` }}
              />
              <p className="font-mono text-xs text-muted-foreground">
                <span className="text-foreground">rounded-{step}</span>
                <span className="block break-words">
                  {token.reference
                    ?.replace(/[{}]/g, '')
                    .replace('radius.', '') ?? token.value}
                </span>
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** Shadows, reserved for surfaces that float. */
export function ShadowScale() {
  return (
    <div className="grid gap-5">
      <p className="max-w-[64ch] text-sm text-muted-foreground">
        Static depth comes from borders and surface contrast. Shadows are
        reserved for what floats: dialogs, menus, tooltips and toasts.
      </p>
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 rounded-lg border border-border bg-muted p-6 sm:grid-cols-3 lg:grid-cols-5">
        {shadowScale.map((token) => (
          <div key={token.name} className="grid gap-3">
            <div
              aria-hidden
              className="h-20 rounded-lg border border-border bg-surface"
              style={{ boxShadow: `var(${token.cssVar})` }}
            />
            <p className={eyebrow}>
              <span className="text-foreground">shadow-{stepOf(token)}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
