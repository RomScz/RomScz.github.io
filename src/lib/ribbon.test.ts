import { describe, expect, it } from 'vitest'
import { offsetPath, ribbonStripes } from './ribbon'

const downThenLeft = [
  { x: 500, y: 0 },
  { x: 500, y: 300 },
  { x: 0, y: 300 },
]

describe('offsetPath', () => {
  it('rounds a corner along the centre line', () => {
    expect(offsetPath(downThenLeft, 100, 0)).toBe('M500 0 L500 200 A100 100 0 0 1 400 300 L0 300')
  })

  it('tightens the bend on the inside and widens it on the outside', () => {
    // Travelling down then left is a right-hand bend, so "right" is the inside.
    expect(offsetPath(downThenLeft, 100, 20)).toBe('M480 0 L480 200 A80 80 0 0 1 400 280 L0 280')
    expect(offsetPath(downThenLeft, 100, -20)).toBe('M520 0 L520 200 A120 120 0 0 1 400 320 L0 320')
  })
})

describe('ribbonStripes', () => {
  it('fills the ribbon from left to right, with exact outer edges and no gaps', () => {
    const edges = ribbonStripes(downThenLeft, 100, 10).map(({ d, width }) => {
      const centre = Number(/^M(\S+)/.exec(d)?.[1])
      return [centre - width / 2, centre + width / 2]
    })

    // Centred on x = 500, five stripes of 10. All but the last reach 1 under the next.
    expect(edges).toEqual([
      [475, 486],
      [485, 496],
      [495, 506],
      [505, 516],
      [515, 525],
    ])
  })
})
