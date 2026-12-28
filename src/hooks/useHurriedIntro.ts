import { useEffect, type RefObject } from 'react'

const HURRY = 3

/**
 * The opening animation plays on a clock. Someone who scrolls before it ends
 * should not wait for it: it speeds up, and ends at once when it is out of sight.
 */
export function useHurriedIntro(introRef: RefObject<Element | null>) {
  useEffect(() => {
    const hurry = () => {
      const playing = document
        .getAnimations()
        .filter(({ timeline, playState }) => timeline === document.timeline && playState !== 'finished')
        .filter((animation) => animation instanceof CSSAnimation)
      if (playing.length === 0) window.removeEventListener('scroll', hurry)

      const outOfSight = introRef.current!.getBoundingClientRect().bottom < 0
      for (const animation of playing) {
        if (outOfSight) animation.finish()
        else if (animation.playbackRate !== HURRY) animation.updatePlaybackRate(HURRY)
      }
    }

    window.addEventListener('scroll', hurry, { passive: true })
    // The browser may have restored a position further down the page.
    if (window.scrollY > 0) hurry()
    return () => window.removeEventListener('scroll', hurry)
  }, [introRef])
}
