import { useRef, type MouseEvent } from 'react'
import { useLocale } from '../content'
import { LOCALES, PATHS } from '../lib/locale'
import { navigate } from '../lib/navigation'
import { toggleTheme } from '../lib/theme'
import styles from './Header.module.css'

const LANGUAGE_NAMES = { fr: 'Français', en: 'English' }

export function Header() {
  const { locale, content } = useLocale()
  const { ui, nav } = content
  const menuRef = useRef<HTMLUListElement>(null)
  const otherLocale = LOCALES.find((candidate) => candidate !== locale)!

  function switchLanguage(event: MouseEvent) {
    // Leave "open in a new tab" and friends to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(PATHS[otherLocale])
  }

  return (
    <header className={styles.header}>
      <a className={styles.name} href="#main">
        Romain Sconza
      </a>

      <nav className={styles.nav} aria-label={ui.mainNav}>
        <button type="button" className={styles.menuButton} popoverTarget="menu">
          {ui.menu}
        </button>
        {/* A native popover on phones, a plain row of links on larger screens. */}
        <ul ref={menuRef} id="menu" popover="auto" className={styles.links}>
          {Object.entries(nav).map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => menuRef.current?.hidePopover?.()}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <a
        className={styles.language}
        href={PATHS[otherLocale]}
        hrefLang={otherLocale}
        lang={otherLocale}
        onClick={switchLanguage}
      >
        <span className={styles.long}>{LANGUAGE_NAMES[otherLocale]}</span>
        <span className={styles.short} aria-hidden="true">
          {otherLocale.toUpperCase()}
        </span>
      </a>

      <button type="button" className={styles.theme} onClick={toggleTheme} aria-label={ui.toggleTheme}>
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
          <circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 2.75a7.25 7.25 0 0 1 0 14.5z" fill="currentColor" />
        </svg>
      </button>
    </header>
  )
}
