/** Switches between light and dark, starting from whatever is on screen now. */
export function toggleTheme() {
  const root = document.documentElement
  const current = root.dataset.theme ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  const next = current === 'dark' ? 'light' : 'dark'

  root.dataset.theme = next
  try {
    localStorage.setItem('theme', next)
  } catch {
    // Storage can be blocked. The choice then lasts for this visit only.
  }
}
