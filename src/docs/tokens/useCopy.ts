import { useCallback, useEffect, useRef, useState } from 'react'

/** Copies text and reports `copied` for a moment, for inline feedback. */
export function useCopy(duration = 1400) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text)
      } catch {
        return false
      }
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), duration)
      return true
    },
    [duration],
  )

  return { copied, copy }
}
