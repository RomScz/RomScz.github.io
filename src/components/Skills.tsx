import { useLocale } from '../content'
import type { Credential } from '../content/types'
import styles from './Skills.module.css'

export function Skills() {
  const { skills } = useLocale().content

  return (
    <section id="skills" aria-labelledby="skills-title" className={`wrap ${styles.section}`}>
      <h2 id="skills-title">{skills.heading}</h2>
      <div className={styles.columns}>
        <dl className={styles.specs}>
          {skills.groups.map(({ name, items }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{items.join(', ')}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.credentials}>
          <Credentials {...skills.certifications} />
          <Credentials {...skills.education} />
          <Credentials {...skills.languages} />
        </div>
      </div>
    </section>
  )
}

function Credentials({ heading, items }: { heading: string; items: Credential[] }) {
  return (
    <div>
      <h3>{heading}</h3>
      <ul>
        {items.map(({ title, detail }) => (
          <li key={title}>
            <strong>{title}</strong>
            <span>{detail}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
