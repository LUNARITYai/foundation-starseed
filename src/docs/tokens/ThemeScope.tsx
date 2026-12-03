import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

/**
 * Renders its children in a fixed theme, whatever the page theme is. Both
 * themes' semantic tokens are addressable on any element
 * (`[data-theme='light' | 'dark']`), which is what makes side-by-side previews
 * possible. Portaled content (dialogs, menus) still follows the page theme.
 */
export function ThemeScope({
  theme,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { theme: 'light' | 'dark' }) {
  return (
    <div
      data-theme={theme}
      className={cn('bg-background text-foreground', className)}
      {...props}
    />
  )
}
