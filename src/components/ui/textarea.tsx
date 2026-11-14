import { forwardRef, type TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import { fieldControl } from '@/lib/styles'

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn('min-h-20 py-2 leading-normal', fieldControl, className)}
      {...props}
    />
  ),
)
Textarea.displayName = 'Textarea'

export { Textarea }
export type { TextareaProps }
