import { describe, expect, it } from 'vitest'
import {
  accentScale,
  colorGroups,
  neutralScale,
  radiusSteps,
  semanticColor,
  spacingScale,
  stepOf,
  toPx,
  ungroupedColors,
} from './data'

describe('token docs data', () => {
  it('groups every semantic color, so a new token cannot be left undocumented', () => {
    // Add the token to a group in colorGroups (src/docs/tokens/data.ts).
    expect(ungroupedColors).toEqual([])
  })

  it('only groups tokens that exist in both themes', () => {
    for (const group of colorGroups) {
      for (const short of group.tokens) {
        expect(semanticColor(short), short).not.toBeNull()
      }
    }
  })

  it('describes every semantic color', () => {
    for (const group of colorGroups) {
      for (const short of group.tokens) {
        expect(semanticColor(short)?.description, short).toBeTruthy()
      }
    }
  })

  it('orders scales with named steps first, then ascending numbers', () => {
    expect(stepOf(accentScale[0])).toBe('base')
    expect(neutralScale.map(stepOf)).toEqual(
      neutralScale.map(stepOf).sort((a, b) => Number(a) - Number(b)),
    )
    expect(spacingScale.map(stepOf)[0]).toBe('0')
  })

  it('leaves the radius base out of the steps', () => {
    expect(radiusSteps.map(stepOf)).not.toContain('base')
    expect(radiusSteps.map(stepOf)).toContain('full')
  })

  it('converts rem to pixels', () => {
    expect(toPx('0.25rem')).toBe(4)
    expect(toPx('16px')).toBe(16)
    expect(toPx('0')).toBe(0)
  })
})
