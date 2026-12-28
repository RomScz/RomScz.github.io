/**
 * Geometry of the five-stripe ribbon.
 *
 * The ribbon follows a centre line made of horizontal and vertical runs joined
 * by quarter turns. Each stripe is that same line shifted sideways, with the
 * radius of every turn adjusted so the stripes stay perfectly parallel.
 */
export interface Point {
  x: number
  y: number
}

export const STRIPE_COUNT = 5

function direction(from: Point, to: Point): Point {
  return { x: Math.sign(to.x - from.x), y: Math.sign(to.y - from.y) }
}

/** The unit vector pointing to the right of the direction of travel. */
function rightOf(dir: Point): Point {
  return { x: 0 - dir.y, y: dir.x }
}

const round = (value: number) => Math.round(value * 100) / 100

/** SVG path for `points`, shifted by `offset` pixels to the right of travel. */
export function offsetPath(points: readonly Point[], radius: number, offset: number): string {
  const commands: string[] = []

  points.forEach((point, index) => {
    const previous = points[index - 1]
    const next = points[index + 1]

    if (!previous || !next) {
      const neighbour = previous ? direction(previous, point) : next ? direction(point, next) : { x: 0, y: 0 }
      const right = rightOf(neighbour)
      const x = round(point.x + right.x * offset)
      const y = round(point.y + right.y * offset)
      commands.push(`${previous ? 'L' : 'M'}${x} ${y}`)
      return
    }

    const before = direction(previous, point)
    const after = direction(point, next)
    const turn = Math.sign(before.x * after.y - before.y * after.x) // 1 = right-hand bend
    const shift = { x: rightOf(before).x + rightOf(after).x, y: rightOf(before).y + rightOf(after).y }
    const corner = { x: point.x + shift.x * offset, y: point.y + shift.y * offset }
    const r = radius - turn * offset

    commands.push(
      `L${round(corner.x - before.x * r)} ${round(corner.y - before.y * r)}`,
      `A${round(r)} ${round(r)} 0 0 ${turn > 0 ? 1 : 0} ${round(corner.x + after.x * r)} ${round(corner.y + after.y * r)}`,
    )
  })

  return commands.join(' ')
}

export interface Stripe {
  d: string
  width: number
}

/** How far each stripe reaches under the next one, so no gap ever shows between them. */
const OVERLAP = 1

/**
 * The stripes in painting order: from left to right wherever the ribbon runs
 * down the page. The overlap stays inside the ribbon, whose outer edges are exact.
 */
export function ribbonStripes(points: readonly Point[], radius: number, stripe: number): Stripe[] {
  const middle = (STRIPE_COUNT - 1) / 2
  return Array.from({ length: STRIPE_COUNT }, (_, index) => {
    const overlap = index < STRIPE_COUNT - 1 ? OVERLAP : 0
    return {
      d: offsetPath(points, radius, (middle - index) * stripe - overlap / 2),
      width: stripe + overlap,
    }
  })
}
