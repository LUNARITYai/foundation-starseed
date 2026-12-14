import { createContext } from 'react'

/**
 * For controls a `<label for>` cannot name, such as the Slider thumbs: they
 * point `aria-labelledby` at the label of the surrounding Field.
 */
export const FieldContext = createContext<{
  controlId: string
  labelId: string
} | null>(null)
