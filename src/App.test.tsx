import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from './App'

function visit(path: string) {
  window.history.replaceState(null, '', path)
  return render(<App initialPath={path} />)
}

beforeEach(() => {
  window.matchMedia = (query) => ({ matches: query.includes('reduce'), media: query }) as MediaQueryList
})
afterEach(cleanup)

describe('App', () => {
  it('serves French at the root and English under /en/', () => {
    visit('/')
    expect(screen.getByRole('heading', { name: 'Expérience' })).toBeTruthy()
    expect(document.documentElement.lang).toBe('fr')
    cleanup()

    visit('/en/')
    expect(screen.getByRole('heading', { name: 'Experience' })).toBeTruthy()
    expect(document.documentElement.lang).toBe('en')
  })

  it('switches language in place and updates the address', () => {
    visit('/')
    fireEvent.click(screen.getByRole('link', { name: /English/ }))

    expect(window.location.pathname).toBe('/en/')
    expect(screen.getByRole('heading', { name: 'Tech specs' })).toBeTruthy()
    expect(document.title).toContain('software engineer')
  })

  it.each([
    { path: '/', label: /Télécharger mon CV/, file: 'CV_Romain_SCONZA_FR.pdf' },
    { path: '/en/', label: /Download my CV/, file: 'CV_Romain_SCONZA_EN.pdf' },
  ])('offers the CV in the language of $path', ({ path, label, file }) => {
    visit(path)
    const links = screen.getAllByRole('link', { name: label })

    expect(links.length).toBeGreaterThan(0)
    for (const link of links) {
      expect(link.getAttribute('href')).toBe(`/cv/${file}`)
      expect(link.hasAttribute('download')).toBe(true)
    }
  })

  it('shows the not-found page for unknown addresses', () => {
    visit('/bigdata.html')
    expect(screen.getByRole('heading', { name: 'Sortie de piste' })).toBeTruthy()
  })
})
