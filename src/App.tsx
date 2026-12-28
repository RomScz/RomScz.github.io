import { useEffect } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { NotFound } from './components/NotFound'
import { Scrollbar } from './components/Scrollbar'
import { Skills } from './components/Skills'
import { CONTENT, LocaleContext } from './content'
import { localeFromPath, type Locale } from './lib/locale'
import { usePathname } from './lib/navigation'

export function App({ initialPath }: { initialPath: string }) {
  const locale = localeFromPath(usePathname(initialPath))
  return locale ? <Home locale={locale} /> : <NotFound />
}

function Home({ locale }: { locale: Locale }) {
  const { meta, ui } = CONTENT[locale]

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = meta.title
  }, [locale, meta.title])

  return (
    <LocaleContext value={locale}>
      <a className="skip-link" href="#main">
        {ui.skipToContent}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <Scrollbar />
    </LocaleContext>
  )
}
