import { describe, expect, it } from 'vitest'
import { site } from '@/site'
import { documentTitle, hrefFor, parseHash } from './route'

describe('parseHash', () => {
  it('maps each view hash to its view', () => {
    expect(parseHash('#/components').view).toBe('components')
    expect(parseHash('#/example').view).toBe('example')
    expect(parseHash('#/tokens').view).toBe('tokens')
  })

  it('falls back to the overview for empty or unknown hashes', () => {
    expect(parseHash('')).toEqual({ view: 'overview', anchor: null })
    expect(parseHash('#/nope')).toEqual({ view: 'overview', anchor: null })
    expect(parseHash('#main-content').view).toBe('overview')
  })

  it('reads an in-page anchor after the view', () => {
    expect(parseHash('#/components/dialog')).toEqual({
      view: 'components',
      anchor: 'dialog',
    })
  })

  it('ignores an anchor on an unknown view', () => {
    expect(parseHash('#/nope/dialog').anchor).toBeNull()
  })
})

describe('hrefFor', () => {
  it('round-trips through parseHash', () => {
    expect(parseHash(hrefFor('tokens'))).toEqual({
      view: 'tokens',
      anchor: null,
    })
    expect(parseHash(hrefFor('components', 'dropdown-menu'))).toEqual({
      view: 'components',
      anchor: 'dropdown-menu',
    })
  })
})

describe('documentTitle', () => {
  it('names the project on the overview and prefixes other views', () => {
    expect(documentTitle('overview')).toBe(site.name)
    expect(documentTitle('example')).toBe(`Example · ${site.name}`)
  })
})
