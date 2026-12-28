export type Locale = 'en' | 'fr'

export const LOCALES: readonly Locale[] = ['en', 'fr']

/** English is what visitors land on. French is one click away in the header. */
export const PATHS: Record<Locale, string> = { en: '/', fr: '/fr/' }

/** The locale served at `pathname`, or `null` when no page lives there. */
export function localeFromPath(pathname: string): Locale | null {
  const path = pathname.replace(/index\.html$/, '').replace(/\/*$/, '/')
  return LOCALES.find((locale) => PATHS[locale] === path) ?? null
}
