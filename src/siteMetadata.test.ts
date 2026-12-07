/// <reference types="node" />
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { site } from './site'
import { fillSiteMetadata } from './siteMetadata'

const source = readFileSync(
  path.resolve(import.meta.dirname, '../index.html'),
  'utf8',
)

const page = new DOMParser().parseFromString(
  fillSiteMetadata(source),
  'text/html',
)

const meta = (selector: string) =>
  page.querySelector(`meta[${selector}]`)?.getAttribute('content')

describe('page metadata', () => {
  it('describes the site as the site configuration does', () => {
    expect(meta('name="description"')).toBe(site.description)
    expect(meta('property="og:description"')).toBe(site.shareDescription)
    expect(meta('name="twitter:description"')).toBe(site.shareDescription)
  })
})
