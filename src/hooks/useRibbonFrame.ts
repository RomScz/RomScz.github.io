import { useLayoutEffect, useRef, useState } from 'react'
import { STRIPE_COUNT } from '../lib/ribbon'

export interface RibbonFrame {
  width: number
  height: number
  /** Width of one stripe, in pixels. */
  stripe: number
  /** Horizontal centre of the vertical run next to the timeline. */
  axis: number
}

/**
 * Measures the area a ribbon is drawn in, and the `.ribbon-lane` element inside
 * it. CSS alone decides where the lane sits and how wide it is, so the drawn
 * ribbon and the timeline below always line up.
 */
export function useRibbonFrame() {
  const areaRef = useRef<HTMLDivElement>(null)
  const laneRef = useRef<HTMLSpanElement>(null)
  const [frame, setFrame] = useState<RibbonFrame | null>(null)

  useLayoutEffect(() => {
    const area = areaRef.current
    const lane = laneRef.current
    if (!area || !lane) return

    const observer = new ResizeObserver(() => {
      const areaBox = area.getBoundingClientRect()
      const laneBox = lane.getBoundingClientRect()
      setFrame({
        width: areaBox.width,
        height: areaBox.height,
        stripe: laneBox.width / STRIPE_COUNT,
        axis: laneBox.left - areaBox.left + laneBox.width / 2,
      })
    })
    observer.observe(area)
    return () => observer.disconnect()
  }, [])

  return { areaRef, laneRef, frame }
}
