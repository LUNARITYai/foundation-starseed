import { useState } from 'react'

/**
 * The value of a component that works controlled or uncontrolled. Pass
 * `'value' in props` as `controlled`: passing the `value` prop at all makes the
 * component controlled, so `value={undefined}` means empty. The setter only
 * moves the uncontrolled value; call `onValueChange` yourself.
 */
export function useControllableValue<T>(
  controlled: boolean,
  value: T | undefined,
  defaultValue: T | undefined,
) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue)
  return [controlled ? value : uncontrolled, setUncontrolled] as const
}
