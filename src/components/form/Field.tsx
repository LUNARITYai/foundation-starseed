import {
  cloneElement,
  forwardRef,
  isValidElement,
  useId,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react'
import { CircleAlert } from 'lucide-react'

import { cn } from '@/lib/utils'
import { FieldContext } from '@/components/form/field-context'
import { Label } from '@/components/ui/label'

/** Props `Field` wires onto the control. */
export interface FieldControlProps {
  id: string
  'aria-describedby'?: string
  'aria-invalid'?: true
  'aria-required'?: true
}

export interface FieldProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  label: ReactNode
  hint?: ReactNode
  /** Error message. Marks the control invalid and is announced to assistive tech. */
  error?: ReactNode
  required?: boolean
  /** `horizontal` puts the control before the label, for checkboxes and switches. */
  orientation?: 'vertical' | 'horizontal'
  /**
   * The control. An element receives `id`, `aria-describedby`, `aria-invalid`
   * and `aria-required` directly. Use a function when the focusable element is
   * nested inside the one you render (Select, for example).
   */
  children:
    | ReactElement<Partial<FieldControlProps>>
    | ((props: FieldControlProps) => ReactNode)
}

const Field = forwardRef<HTMLDivElement, FieldProps>(
  (
    {
      label,
      hint,
      error,
      required,
      orientation = 'vertical',
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const id = useId()
    const hintId = hint ? `${id}-hint` : undefined
    const errorId = error ? `${id}-error` : undefined
    const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

    const labelId = `${id}-label`

    const controlProps: FieldControlProps = {
      id,
      'aria-describedby': describedBy,
      'aria-invalid': error ? true : undefined,
      'aria-required': required ? true : undefined,
    }

    const control = (
      <FieldContext.Provider value={{ controlId: id, labelId }}>
        {typeof children === 'function'
          ? children(controlProps)
          : isValidElement(children)
            ? cloneElement(children, controlProps)
            : children}
      </FieldContext.Provider>
    )

    const labelNode = (
      <Label id={labelId} htmlFor={id}>
        {label}
        {required && (
          <span aria-hidden className="ml-0.5 text-muted-foreground">
            *
          </span>
        )}
      </Label>
    )

    const messages = (
      <>
        {hint && (
          <p id={hintId} className="text-sm text-muted-foreground">
            {hint}
          </p>
        )}
        {error && (
          <p
            id={errorId}
            role="alert"
            className="flex items-start gap-1.5 text-sm text-destructive"
          >
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
            {error}
          </p>
        )}
      </>
    )

    if (orientation === 'horizontal') {
      return (
        <div
          ref={ref}
          className={cn(
            'grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-1',
            className,
          )}
          {...props}
        >
          {control}
          {labelNode}
          <div className="col-start-2 grid gap-1.5 empty:hidden">
            {messages}
          </div>
        </div>
      )
    }

    return (
      <div ref={ref} className={cn('grid gap-2', className)} {...props}>
        {labelNode}
        {control}
        {messages}
      </div>
    )
  },
)
Field.displayName = 'Field'

export { Field }
