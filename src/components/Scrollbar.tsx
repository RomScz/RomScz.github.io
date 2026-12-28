import { useEffect, useRef, type PointerEvent } from 'react'
import styles from './Scrollbar.module.css'

const page = () => document.documentElement
const scrollRange = () => page().scrollHeight - window.innerHeight
/** How far the thumb can move along its rail, in pixels. */
const travel = (rail: HTMLElement, thumb: HTMLElement) => rail.clientHeight - thumb.offsetHeight

/**
 * A piece of the ribbon in place of the native scrollbar, which would cut the
 * page's gradients with a column of its own. Only shown with a mouse or a
 * trackpad (see the CSS). Scrolling itself stays native.
 */
export function Scrollbar() {
  const railRef = useRef<HTMLDivElement>(null)
  const thumbRef = useRef<HTMLDivElement>(null)
  const grabRef = useRef<{ pointerY: number; scrollY: number } | null>(null)

  useEffect(() => {
    const rail = railRef.current!
    const thumb = thumbRef.current!
    const place = () => {
      const range = scrollRange()
      thumb.hidden = range <= 0
      if (range <= 0) return
      thumb.style.height = `${(window.innerHeight / page().scrollHeight) * 100}%`
      thumb.style.translate = `0 ${Math.min(Math.max(window.scrollY / range, 0), 1) * travel(rail, thumb)}px`
    }

    place()
    const observer = new ResizeObserver(place)
    observer.observe(page())
    observer.observe(rail)
    window.addEventListener('scroll', place, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', place)
    }
  }, [])

  function press(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return
    event.preventDefault() // No text selection while dragging.

    if (event.target === thumbRef.current) {
      event.currentTarget.setPointerCapture(event.pointerId)
      grabRef.current = { pointerY: event.clientY, scrollY: window.scrollY }
      return
    }
    // Beside the thumb: one screen up or down, like a native scrollbar.
    const above = event.clientY < thumbRef.current!.getBoundingClientRect().top
    window.scrollBy({ top: window.innerHeight * (above ? -0.9 : 0.9) })
  }

  function drag(event: PointerEvent) {
    const grab = grabRef.current
    if (!grab) return
    const moved = (event.clientY - grab.pointerY) / travel(railRef.current!, thumbRef.current!)
    window.scrollTo({ top: grab.scrollY + moved * scrollRange(), behavior: 'instant' })
  }

  return (
    <div
      ref={railRef}
      className={styles.rail}
      data-scrollbar=""
      aria-hidden="true"
      onPointerDown={press}
      onPointerMove={drag}
      onLostPointerCapture={() => (grabRef.current = null)}
    >
      <div ref={thumbRef} className={styles.thumb} />
    </div>
  )
}
