import { Children, Fragment, isValidElement, type ReactNode } from 'react'
import * as library from '@/components'

const WIDTH = 72

// Component identity -> exported name. Looking names up by identity (not by
// function name) keeps snippets correct after minification.
const libraryNames = new Map<unknown, string>()
for (const [name, value] of Object.entries(library)) {
  if (
    (typeof value === 'function' || typeof value === 'object') &&
    value !== null &&
    !libraryNames.has(value)
  ) {
    libraryNames.set(value, name)
  }
}

type Element = ReturnType<typeof elementOf>
const elementOf = (node: ReactNode) =>
  isValidElement<Record<string, unknown>>(node) ? node : null

interface NamedType {
  displayName?: string
  name?: string
  render?: { displayName?: string; name?: string }
}

export function nameOf(type: unknown): string {
  if (typeof type === 'string') return type
  if (type === Fragment) return 'Fragment'
  const known = libraryNames.get(type)
  if (known) return known
  const t = type as NamedType
  return (
    t.displayName ??
    t.render?.displayName ??
    t.name ??
    t.render?.name ??
    'Component'
  )
}

const quote = (value: string) =>
  `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`

function formatValue(value: unknown): string {
  if (value === null || value === undefined) return String(value)
  if (typeof value === 'string') return quote(value)
  if (typeof value === 'number' || typeof value === 'boolean')
    return String(value)
  if (typeof value === 'function') return '() => {}'
  if (value instanceof Date) {
    const parts = [value.getFullYear(), value.getMonth(), value.getDate()]
    return `new Date(${parts.join(', ')})`
  }
  const element = elementOf(value as ReactNode)
  if (element) return elementLines(element).join('\n')
  if (Array.isArray(value)) return `[${value.map(formatValue).join(', ')}]`
  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>)
    return entries.length
      ? `{ ${entries.map(([k, v]) => `${k}: ${formatValue(v)}`).join(', ')} }`
      : '{}'
  }
  return String(value)
}

function formatProp(key: string, value: unknown): string | null {
  if (value === undefined || key === 'key' || key === 'ref') return null
  if (value === true) return key
  if (typeof value === 'string' && !value.includes('"')) {
    return `${key}="${value}"`
  }
  return `${key}={${formatValue(value)}}`
}

const indent = (lines: string[], by = '  ') => lines.map((l) => by + l)

function textChild(text: string): string {
  return /[{}<>]/.test(text) ? `{${quote(text)}}` : text
}

function elementLines(element: NonNullable<Element>): string[] {
  const { children, ...rest } = element.props
  const name = nameOf(element.type)
  const attrs = Object.entries(rest)
    .map(([key, value]) => formatProp(key, value))
    .filter((attr): attr is string => attr !== null)
  const kids = Children.toArray(children as ReactNode)

  const single = `<${[name, ...attrs].join(' ')}`
  const head =
    single.length + 2 <= WIDTH && !attrs.some((a) => a.includes('\n'))
      ? [kids.length ? `${single}>` : `${single} />`]
      : [
          `<${name}`,
          ...indent(attrs.flatMap((a) => a.split('\n'))),
          kids.length ? '>' : '/>',
        ]

  if (!kids.length) return head

  const close = `</${name}>`
  const inline =
    kids.length === 1 &&
    (typeof kids[0] === 'string' || typeof kids[0] === 'number')
      ? textChild(String(kids[0]))
      : null
  if (inline !== null && head.length === 1) {
    const line = `${head[0]}${inline}${close}`
    if (line.length <= WIDTH) return [line]
  }
  return [...head, ...indent(childLines(kids)), close]
}

function childLines(kids: ReactNode[]): string[] {
  return kids.flatMap((kid) => {
    if (typeof kid === 'string' || typeof kid === 'number') {
      const text = String(kid).trim()
      return text ? [textChild(text)] : []
    }
    const element = elementOf(kid)
    if (!element) return []
    if (element.type === Fragment) {
      return [
        '<>',
        ...indent(
          childLines(Children.toArray(element.props.children as ReactNode)),
        ),
        '</>',
      ]
    }
    return elementLines(element)
  })
}

/** JSX source for what `node` renders. A top-level fragment is unwrapped. */
export function toJsx(node: ReactNode): string {
  const element = elementOf(node)
  const kids =
    element?.type === Fragment
      ? Children.toArray(element.props.children as ReactNode)
      : Children.toArray(node)
  return childLines(kids).join('\n')
}

/** Names of library components used anywhere in `node`, in order of appearance. */
export function usedLibraryNames(node: ReactNode, found = new Set<string>()) {
  // Array props can hold plain data (options, say), which is not a React child,
  // so arrays are walked by hand instead of through `Children`.
  if (Array.isArray(node)) {
    for (const child of node) usedLibraryNames(child, found)
    return found
  }
  const element = elementOf(node)
  if (!element) return found
  if (libraryNames.has(element.type)) found.add(nameOf(element.type))
  for (const value of Object.values(element.props)) {
    if (isValidElement(value) || Array.isArray(value)) {
      usedLibraryNames(value as ReactNode, found)
    }
  }
  return found
}
