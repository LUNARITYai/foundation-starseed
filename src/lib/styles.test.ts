/// <reference types="node" />
import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import * as styles from './styles'

const root = path.resolve(import.meta.dirname, '..')

const filesUnder = (dir: string): string[] =>
  readdirSync(path.join(root, dir)).flatMap((name) => {
    const entry = `${dir}/${name}`
    return statSync(path.join(root, entry)).isDirectory()
      ? filesUnder(entry)
      : [entry]
  })

// Component sources only: stories and tests may write classes out as examples.
const sources = filesUnder('components').filter(
  (file) => /\.tsx?$/.test(file) && !/\.(stories|test)\.tsx?$/.test(file),
)

// Generic text styles that match by coincidence: small muted text is not
// specific to dialogs.
const EXEMPT = ['dialogDescription']

const shared = Object.entries(styles).filter(
  (entry): entry is [string, string] =>
    typeof entry[1] === 'string' && !EXEMPT.includes(entry[0]),
)

describe('shared style rules', () => {
  it('exports string constants to check against', () => {
    expect(shared.length).toBeGreaterThan(0)
  })

  it('are not retyped in components', () => {
    const retyped = sources.flatMap((file) => {
      const text = readFileSync(path.join(root, file), 'utf8')
      return shared
        .filter(([, value]) => text.includes(value))
        .map(
          ([name]) => `${file} retypes the rule; use ${name} from @/lib/styles`,
        )
    })
    expect(retyped).toEqual([])
  })
})
