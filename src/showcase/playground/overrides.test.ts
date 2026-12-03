import { beforeEach, describe, expect, it } from 'vitest'
import {
  NO_OVERRIDES,
  STORAGE_KEY,
  VAR_ACCENT,
  VAR_ACCENT_FOREGROUND,
  VAR_RADIUS,
  applyOverrides,
  clampRadius,
  loadOverrides,
  overridesToJson,
  parseStored,
  saveOverrides,
  toCssVars,
} from './overrides'

describe('toCssVars', () => {
  it('is empty when nothing is overridden', () => {
    expect(toCssVars(NO_OVERRIDES)).toEqual({})
  })

  it('writes a readable foreground together with a custom accent', () => {
    expect(toCssVars({ accent: '#1d4ed8', radius: null })).toEqual({
      [VAR_ACCENT]: '#1d4ed8',
      [VAR_ACCENT_FOREGROUND]: '#ffffff',
    })
    expect(
      toCssVars({ accent: '#a3e635', radius: null })[VAR_ACCENT_FOREGROUND],
    ).toBe('#000000')
  })

  it('writes radius in pixels, including zero', () => {
    expect(toCssVars({ accent: null, radius: 0 })).toEqual({
      [VAR_RADIUS]: '0px',
    })
  })
})

describe('clampRadius', () => {
  it('rounds and keeps the value in range', () => {
    expect(clampRadius(-3)).toBe(0)
    expect(clampRadius(99)).toBe(16)
    expect(clampRadius(5.6)).toBe(6)
  })
})

describe('parseStored', () => {
  it('returns no overrides for missing, malformed or wrong-shaped data', () => {
    for (const raw of [null, '', 'nope', '42', 'null']) {
      expect(parseStored(raw)).toEqual(NO_OVERRIDES)
    }
  })

  it('sanitizes stored values', () => {
    expect(parseStored('{"accent":"#ABC","radius":99}')).toEqual({
      accent: '#aabbcc',
      radius: 16,
    })
    expect(parseStored('{"accent":"red","radius":"x"}')).toEqual(NO_OVERRIDES)
  })
})

describe('applyOverrides', () => {
  it('sets variables and clears the ones no longer overridden', () => {
    const root = document.createElement('div')
    applyOverrides({ accent: '#fb7185', radius: 8 }, root)
    expect(root.style.getPropertyValue(VAR_ACCENT)).toBe('#fb7185')
    expect(root.style.getPropertyValue(VAR_RADIUS)).toBe('8px')

    applyOverrides({ accent: null, radius: 8 }, root)
    expect(root.style.getPropertyValue(VAR_ACCENT)).toBe('')
    expect(root.style.getPropertyValue(VAR_ACCENT_FOREGROUND)).toBe('')
    expect(root.style.getPropertyValue(VAR_RADIUS)).toBe('8px')
  })
})

describe('persistence', () => {
  beforeEach(() => localStorage.clear())

  it('round-trips through localStorage', () => {
    saveOverrides({ accent: '#fb7185', radius: 12 })
    expect(loadOverrides()).toEqual({ accent: '#fb7185', radius: 12 })
  })

  it('clears storage when everything is reset', () => {
    saveOverrides({ accent: '#fb7185', radius: null })
    saveOverrides(NO_OVERRIDES)
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull()
  })
})

describe('overridesToJson', () => {
  it('includes the theme and the variables set', () => {
    const json = JSON.parse(
      overridesToJson({ accent: '#fb7185', radius: 2 }, 'dark'),
    )
    expect(json.theme).toBe('dark')
    expect(json.overrides[VAR_ACCENT]).toBe('#fb7185')
    expect(json.overrides[VAR_RADIUS]).toBe('2px')
  })
})
