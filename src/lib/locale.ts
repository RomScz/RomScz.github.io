export type Locale = 'fr' | 'en'

export const LOCALES: readonly Locale[] = ['fr', 'en']

export const PATHS: Record<Locale, string> = { fr: '/', en: '/en/' }

/** The locale served at `pathname`, or `null` when no page lives there. */
export function localeFromPath(pathname: string): Locale | null {
  const path = pathname.replace(/index\.html$/, '').replace(/\/*$/, '/')
  return LOCALES.find((locale) => PATHS[locale] === path) ?? null
}
