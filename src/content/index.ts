import { createContext, use } from 'react'
import type { Locale } from '../lib/locale'
import { en } from './en'
import { fr } from './fr'
import type { Content } from './types'

export const CONTENT: Record<Locale, Content> = { fr, en }

export const LocaleContext = createContext<Locale>('en')

export function useLocale() {
  const locale = use(LocaleContext)
  return { locale, content: CONTENT[locale] }
}
