import type { Locale } from '../lib/locale'

export const EMAIL = 'romain.sconza@icloud.com'

export const LINKEDIN = 'https://www.linkedin.com/in/romain-sconza/'

/** The CV offered on each version of the site. The files live in public/cv/. */
export const CV: Record<Locale, string> = {
  fr: '/cv/CV_Romain_SCONZA_FR.pdf',
  en: '/cv/CV_Romain_SCONZA_EN.pdf',
}
