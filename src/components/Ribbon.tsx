import { useId, useRef } from 'react'
import { useHurriedIntro } from '../hooks/useHurriedIntro'
import { useRibbonFrame, type RibbonFrame } from '../hooks/useRibbonFrame'
import { offsetPath, ribbonStripes, STRIPE_COUNT, type Point } from '../lib/ribbon'
import styles from './Ribbon.module.css'

type Variant = 'intro' | 'outro'

/** Room to keep past the edges so the ribbon never shows a cut end. */
const BLEED = 40

/** Reach of the shadow around a bend, in ribbon widths. The CSS leaves this much room around each one. */
const SHADE_REACH = 3.6

function centreLine(variant: Variant, { width, height, stripe, axis }: RibbonFrame, radius: number): Point[] {
  const band = stripe * STRIPE_COUNT

  if (variant === 'outro') {
    return [
      { x: axis, y: 0 },
      { x: axis, y: height - band },
      { x: width + BLEED, y: height - band },
    ]
  }

  const runY = height - band * SHADE_REACH - radius
  // Narrow screens have no free column on the right, so the ribbon starts from the side.
  if (width < 900) {
    return [
      { x: width + BLEED, y: runY },
      { x: axis, y: runY },
      { x: axis, y: height },
    ]
  }

  const dropX = width - axis - band * 0.4
  return [
    { x: dropX, y: -BLEED },
    { x: dropX, y: runY },
    { x: axis, y: runY },
    { x: axis, y: height },
  ]
}

export function Ribbon({ variant }: { variant: Variant }) {
  const { areaRef, laneRef, frame } = useRibbonFrame()

  return (
    <div ref={areaRef} className={`${styles.area} ${styles[variant]}`} aria-hidden="true">
      <div className="wrap">
        <span ref={laneRef} className="ribbon-lane" />
      </div>
      {frame && <Artwork variant={variant} frame={frame} />}
      {frame && variant === 'intro' && <IntroCue />}
    </div>
  )
}

/** Present once the intro is being drawn: the timeline waits for it (see Experience.module.css). */
function IntroCue() {
  const ref = useRef<HTMLSpanElement>(null)
  useHurriedIntro(ref)
  return <span ref={ref} className={styles.cue} data-intro-drawing="" />
}

function Artwork({ variant, frame }: { variant: Variant; frame: RibbonFrame }) {
  const id = useId()
  const { width, height, stripe } = frame
  const band = stripe * STRIPE_COUNT
  const radius = band * 1.25
  const line = centreLine(variant, frame, radius)
  const viewBox = `0 0 ${width} ${height}`

  return (
    <>
      <svg className={styles.stripes} viewBox={viewBox}>
        {ribbonStripes(line, radius, stripe).map(({ d, width: strokeWidth }, index) => (
          <path key={index} d={d} pathLength={1} strokeWidth={strokeWidth} style={{ stroke: `var(--stripe-${index + 1})` }} />
        ))}
      </svg>

      <svg className={styles.shade} viewBox={viewBox}>
        <defs>
          <Stipple id={`${id}-stipple`} />
          <radialGradient id={`${id}-shadow`}>
            <stop offset="0.15" stopOpacity="0.85" />
            <stop offset="1" stopOpacity="0" />
          </radialGradient>
          <mask id={`${id}-band`} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={height}>
            <path d={offsetPath(line, radius, 0)} stroke="#fff" strokeWidth={band} />
          </mask>
        </defs>
        {/* Darkens the ribbon around each bend, like an airbrushed poster. */}
        <g mask={`url(#${id}-band)`}>
          <g filter={`url(#${id}-stipple)`}>
            {line.slice(1, -1).map(({ x, y }) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={band * SHADE_REACH} fill={`url(#${id}-shadow)`} />
            ))}
          </g>
        </g>
      </svg>
    </>
  )
}

/** Turns a smooth shadow into printed grain: noise decides which pixels keep ink. */
function Stipple({ id }: { id: string }) {
  return (
    <filter id={id} x="0" y="0" width="100%" height="100%" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" />
      <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="noise" />
      <feComposite in="SourceAlpha" in2="noise" operator="arithmetic" k2="4" k3="6" k4="-5.4" result="dots" />
      <feComposite in="dots" in2="SourceAlpha" operator="in" result="clipped" />
      <feFlood floodColor="var(--stripe-shade)" />
      <feComposite in2="clipped" operator="in" />
    </filter>
  )
}
