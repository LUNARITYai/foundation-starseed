import { GROUPS, type ComponentDoc, type Group } from './types'

export * from './types'
export { toJsx, usedLibraryNames } from './jsx'

// One file per component in ../docs. Adding a file registers a component; there
// is no list to keep in sync.
const modules = import.meta.glob<{ default: ComponentDoc }>(
  '../docs/*.docs.tsx',
  { eager: true },
)

export const docs: ComponentDoc[] = Object.values(modules)
  .map((module) => module.default)
  .sort(
    (a, b) =>
      GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group) ||
      a.name.localeCompare(b.name),
  )

/** `DropdownMenu` -> `dropdown-menu`, used as the anchor and hash segment. */
export const docId = (doc: ComponentDoc) =>
  doc.name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

export const docsByGroup: { group: Group; docs: ComponentDoc[] }[] = GROUPS.map(
  (group) => ({ group, docs: docs.filter((doc) => doc.group === group) }),
).filter((entry) => entry.docs.length > 0)
