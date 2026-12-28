/** Switches between light, the default, and dark. The choice is remembered. */
export function toggleTheme() {
  const root = document.documentElement
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark'

  root.dataset.theme = next
  try {
    localStorage.setItem('theme', next)
  } catch {
    // Storage can be blocked. The choice then lasts for this visit only.
  }
}
