import { beforeEach, expect, it } from 'vitest'
import { toggleTheme } from './theme'

beforeEach(() => {
  delete document.documentElement.dataset.theme
  localStorage.clear()
})

it('goes from the light default to dark and back, and remembers the choice', () => {
  toggleTheme()
  expect(document.documentElement.dataset.theme).toBe('dark')
  expect(localStorage.getItem('theme')).toBe('dark')

  toggleTheme()
  expect(document.documentElement.dataset.theme).toBe('light')
  expect(localStorage.getItem('theme')).toBe('light')
})
