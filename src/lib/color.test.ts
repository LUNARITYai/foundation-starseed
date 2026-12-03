import { describe, expect, it } from 'vitest'
import {
  contrastLevel,
  contrastRatio,
  luminance,
  normalizeHex,
  readableForeground,
} from './color'

describe('normalizeHex', () => {
  it('expands short hex and lowercases', () => {
    expect(normalizeHex('#ABC')).toBe('#aabbcc')
    expect(normalizeHex('19C3D6')).toBe('#19c3d6')
  })

  it('rejects anything that is not 3 or 6 hex digits', () => {
    for (const bad of ['', '#12', '#12345', '#gggggg', 'red']) {
      expect(normalizeHex(bad)).toBeNull()
    }
  })
})

describe('contrast', () => {
  it('has the WCAG extremes', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5)
    expect(contrastRatio('#777777', '#777777')).toBeCloseTo(1, 5)
  })

  it('is symmetric', () => {
    expect(contrastRatio('#19c3d6', '#ffffff')).toBeCloseTo(
      contrastRatio('#ffffff', '#19c3d6'),
      10,
    )
  })

  it('ignores an alpha suffix', () => {
    expect(luminance('#ffffff80')).toBeCloseTo(luminance('#ffffff'), 10)
  })

  it('picks black on the nebula cyan, as the design requires', () => {
    expect(readableForeground('#19c3d6')).toBe('#000000')
    expect(readableForeground('#1d4ed8')).toBe('#ffffff')
  })

  it('maps ratios to WCAG levels', () => {
    expect(contrastLevel(7.1)).toBe('AAA')
    expect(contrastLevel(4.5)).toBe('AA')
    expect(contrastLevel(3)).toBe('AA large')
    expect(contrastLevel(2.9)).toBe('Fail')
  })
})
