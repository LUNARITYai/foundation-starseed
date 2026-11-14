import axe from 'axe-core'
import { expect } from 'vitest'

/** Fails with the offending rule ids and nodes when axe finds violations. */
export async function expectNoAxeViolations(container: Element) {
  const results = await axe.run(container)
  expect(
    results.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.html),
    })),
  ).toEqual([])
}
