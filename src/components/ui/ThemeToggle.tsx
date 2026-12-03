import * as React from 'react'
import { Moon, Sun } from 'lucide-react'

import { useTheme } from '@/hooks/useTheme'
import { Button, type ButtonProps } from './Button'

export type ThemeToggleProps = Omit<
  ButtonProps,
  'children' | 'asChild' | 'onClick'
>

/** Icon button that switches between the light and dark theme. */
const ThemeToggle = React.forwardRef<HTMLButtonElement, ThemeToggleProps>(
  ({ variant = 'ghost', size = 'icon', ...props }, ref) => {
    const { theme, toggleTheme } = useTheme()
    const next = theme === 'dark' ? 'light' : 'dark'

    return (
      <Button
        ref={ref}
        type="button"
        variant={variant}
        size={size}
        aria-label={`Switch to ${next} theme`}
        onClick={toggleTheme}
        {...props}
      >
        {theme === 'dark' ? <Sun aria-hidden /> : <Moon aria-hidden />}
      </Button>
    )
  },
)
ThemeToggle.displayName = 'ThemeToggle'

export { ThemeToggle }
