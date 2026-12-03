import { describe, expect, it } from 'vitest'
import { docId, docs, GROUPS, toJsx } from '.'

// Every component module on disk, e.g. `ui/Button.tsx`.
const componentFiles = Object.keys(import.meta.glob('/src/components/**/*.tsx'))
  .filter((path) => !/\.(test|stories)\.tsx$/.test(path))
  .map((path) => path.replace('/src/components/', ''))

describe('component docs registry', () => {
  it('finds the component modules (guards against a vacuous glob)', () => {
    expect(componentFiles.length).toBeGreaterThan(25)
  })

  it('has a docs entry for every component module', () => {
    const documented = new Set(docs.map((doc) => doc.source))
    const missing = componentFiles.filter((file) => !documented.has(file))
    // Add src/showcase/docs/<Name>.docs.tsx for anything listed here.
    expect(missing).toEqual([])
  })

  it('points every entry at a component module that exists', () => {
    const files = new Set(componentFiles)
    const dangling = docs.filter((doc) => !files.has(doc.source))
    expect(dangling.map((doc) => doc.name)).toEqual([])
  })

  it('uses unique names and anchors', () => {
    expect(new Set(docs.map((doc) => doc.name)).size).toBe(docs.length)
    expect(new Set(docs.map(docId)).size).toBe(docs.length)
  })

  it('puts every entry in a known group, in display order', () => {
    expect(docs.every((doc) => GROUPS.includes(doc.group))).toBe(true)
    const order = docs.map((doc) => GROUPS.indexOf(doc.group))
    expect(order).toEqual([...order].sort((a, b) => a - b))
  })

  it('gives every entry a summary and at least one example', () => {
    for (const doc of docs) {
      expect(doc.summary.length, doc.name).toBeGreaterThan(20)
      expect(doc.examples.length, doc.name).toBeGreaterThan(0)
    }
  })

  it('generates a usable snippet for every example', () => {
    for (const doc of docs) {
      for (const example of doc.examples) {
        const code = example.code ?? toJsx(example.render())
        const label = `${doc.name} / ${example.title}`
        expect(code.trim().length, label).toBeGreaterThan(0)
        // An unnamed component means a display name is missing in the library.
        expect(code, label).not.toMatch(/<Component[\s>/]/)
      }
    }
  })

  it('derives anchors from names', () => {
    expect(docId({ name: 'DropdownMenu' } as (typeof docs)[number])).toBe(
      'dropdown-menu',
    )
  })
})
