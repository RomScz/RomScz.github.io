export interface Highlight {
  title: string
  text: string
}

export interface Mission {
  name?: string
  period?: string
  highlights?: Highlight[]
  points: string[]
}

export interface Job {
  id: string
  startYear: string
  company: string
  context: string
  place: string
  period: string
  role: string
  missions: Mission[]
  stack?: string[]
}

export interface Credential {
  title: string
  detail: string
}

/** Everything written on the site. Both languages must fill in every field. */
export interface Content {
  meta: { title: string; description: string }
  ui: {
    skipToContent: string
    mainNav: string
    menu: string
    toggleTheme: string
    stack: string
  }
  nav: { experience: string; skills: string; about: string; contact: string }
  hero: { role: string; intro: string; contact: string }
  cv: { label: string; note: string }
  experience: { heading: string; jobs: Job[] }
  skills: {
    heading: string
    groups: { name: string; items: string[] }[]
    certifications: { heading: string; items: Credential[] }
    education: { heading: string; items: Credential[] }
    languages: { heading: string; items: Credential[] }
  }
  about: { heading: string; paragraphs: string[] }
  contact: { heading: string; location: string }
}
