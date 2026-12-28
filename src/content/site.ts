import type { Locale } from '../lib/locale'

export const EMAIL = 'romain.sconza@icloud.com'

export const PROFILES = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/romain-sconza/' },
  { name: 'GitHub', href: 'https://github.com/RomScz' },
]

/** The CV offered on each version of the site. The files live in public/cv/. */
export const CV: Record<Locale, string> = {
  fr: '/cv/CV_Romain_SCONZA_FR.pdf',
  en: '/cv/CV_Romain_SCONZA_EN.pdf',
}
