import { GROUPS } from './types'

// A lazy glob only lists the files, so the overview can show how many
// components exist without loading every docs entry.
export const docCount = Object.keys(
  import.meta.glob('../docs/*.docs.tsx'),
).length
export const groupCount = GROUPS.length
