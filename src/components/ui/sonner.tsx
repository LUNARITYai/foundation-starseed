import type { CSSProperties } from 'react'
import { Toaster as Sonner, type ToasterProps } from 'sonner'

import { useTheme } from '@/hooks/useTheme'

/**
 * Mount once near the root. Colors come from the semantic tokens through
 * sonner's CSS variables, so toasts follow the theme and runtime overrides.
 * Fire toasts with `toast` (re-exported from `@/components`).
 */
const Toaster = ({ style, ...props }: ToasterProps) => {
  const { theme } = useTheme()

  return (
    <Sonner
      theme={theme}
      closeButton
      style={
        {
          '--normal-bg': 'var(--ds-color-surface)',
          '--normal-text': 'var(--ds-color-foreground)',
          '--normal-border': 'var(--ds-color-border-strong)',
          '--border-radius': 'var(--ds-radius-lg)',
          fontFamily: 'var(--font-sans)',
          ...style,
        } as CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: 'shadow-lg',
          success: '[&_[data-icon]]:text-success',
          error: '[&_[data-icon]]:text-destructive',
          warning: '[&_[data-icon]]:text-warning',
          info: '[&_[data-icon]]:text-info',
          description: '!text-muted-foreground',
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
