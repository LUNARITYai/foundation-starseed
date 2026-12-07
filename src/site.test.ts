/// <reference types="node" />
import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { site } from './site'

const root = path.resolve(import.meta.dirname, '..')

// Everything that ships or builds the starter. Documents an adopter edits by
// hand (README, CHANGELOG, LICENSE, glossary, ADRs, agent docs, checklist) and
// package.json, which cannot read from TypeScript, are deliberately not listed.
const SCANNED = [
  'src',
  '.storybook',
  'index.html',
  'public',
  'scripts',
  'tokens/src',
  'tokens/build.js',
  'vite.config.ts',
  'eslint.config.js',
  'components.json',
]

// The configuration itself.
const ALLOWED = ['src/site.ts']

const filesUnder = (entry: string): string[] =>
  statSync(path.join(root, entry)).isDirectory()
    ? readdirSync(path.join(root, entry)).flatMap((name) =>
        filesUnder(`${entry}/${name}`),
      )
    : [entry]

// Whitespace is collapsed so a name wrapped over two lines is still found.
const normalize = (text: string) => text.replace(/\s+/g, ' ').toLowerCase()

// The author's address without the scheme, so a bare domain is found too.
const authorAddress = site.author.url.replace(/^https?:\/\/|\/$/g, '')

const forbidden = [
  site.name,
  site.repositoryUrl,
  site.siteUrl,
  authorAddress,
].map(normalize)

describe('site configuration', () => {
  const files = SCANNED.flatMap(filesUnder)

  it('scans the source tree, Storybook config and HTML entry', () => {
    expect(files).toEqual(
      expect.arrayContaining([
        'index.html',
        '.storybook/manager.ts',
        'src/docs/Introduction.mdx',
        'src/showcase/ui/Footer.tsx',
      ]),
    )
  })

  it('is the only place that names the project or its links', () => {
    const offenders = files
      .filter((file) => !ALLOWED.includes(file))
      .flatMap((file) => {
        const text = normalize(readFileSync(path.join(root, file), 'utf8'))
        return forbidden
          .filter((term) => text.includes(term))
          .map((term) => `${file}: ${term}`)
      })
    // Read these from src/site.ts instead of writing them out.
    expect(offenders).toEqual([])
  })
})
