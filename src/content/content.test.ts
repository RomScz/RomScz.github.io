import { describe, expect, it } from 'vitest'
import type { Locale } from '../lib/locale'
import { CONTENT } from '.'

/** Replaces every text with its type, leaving only the structure to compare. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, shape(child)]))
  }
  return typeof value
}

function jobs(locale: Locale) {
  return CONTENT[locale].experience.jobs.map(({ id, startYear }) => `${id} ${startYear}`)
}

describe('content', () => {
  it('says the same things in French and in English', () => {
    expect(shape(CONTENT.fr)).toEqual(shape(CONTENT.en))
  })

  it('lists the same jobs, in the same order', () => {
    expect(jobs('fr')).toEqual(jobs('en'))
  })
})
