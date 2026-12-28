import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('popstate', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('popstate', listener)
  }
}

/** The current pathname. `initialPath` is the one the page was prerendered for. */
export function usePathname(initialPath: string): string {
  return useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
    () => initialPath,
  )
}

/** Client-side navigation, cross-faded where the browser supports it. */
export function navigate(path: string) {
  const update = () => {
    window.history.pushState(null, '', path)
    for (const listener of listeners) listener()
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reducedMotion || !('startViewTransition' in document)) {
    update()
    return
  }
  document.startViewTransition(() => flushSync(update))
}
