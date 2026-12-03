import { useMemo, useRef, useSyncExternalStore } from 'react'
import { cssColorToHex } from '@/lib/color'

// The playground writes overrides to <html style>, the theme switch changes
// data-theme: either one can change what a token paints.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['style', 'data-theme'],
  })
  return () => observer.disconnect()
}

/**
 * Reads back the colors the browser actually painted for an element, as hex.
 * Attach `ref` to the element. Values are null until mounted and in
 * environments without canvas, so callers need a fallback.
 */
export function usePaintedColors<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  const snapshot = useSyncExternalStore(
    subscribe,
    () => {
      const element = ref.current
      if (!element) return ''
      const style = getComputedStyle(element)
      const background = cssColorToHex(style.backgroundColor) ?? ''
      const foreground = cssColorToHex(style.color) ?? ''
      return `${background}|${foreground}`
    },
    () => '',
  )

  const colors = useMemo(() => {
    const [background = '', foreground = ''] = snapshot.split('|')
    return {
      background: background || null,
      foreground: foreground || null,
    }
  }, [snapshot])

  return { ref, ...colors }
}
