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
  it('serves English at the root and French under /fr/', () => {
    visit('/')
    expect(screen.getByRole('heading', { name: 'Experience' })).toBeTruthy()
    expect(document.documentElement.lang).toBe('en')
    cleanup()

    visit('/fr/')
    expect(screen.getByRole('heading', { name: 'Expérience' })).toBeTruthy()
    expect(document.documentElement.lang).toBe('fr')
  })

  it('switches language in place and updates the address', () => {
    visit('/')
    fireEvent.click(screen.getByRole('link', { name: /Français/ }))

    expect(window.location.pathname).toBe('/fr/')
    expect(screen.getByRole('heading', { name: 'Expérience' })).toBeTruthy()
    expect(document.title).toContain('ingénieur logiciel')
  })

  it.each([
    { path: '/fr/', label: /Télécharger mon CV/, file: 'CV_Romain_SCONZA_FR.pdf' },
    { path: '/', label: /Download my CV/, file: 'CV_Romain_SCONZA_EN.pdf' },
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
    expect(screen.getByRole('heading', { name: 'Off track' })).toBeTruthy()
  })
})
