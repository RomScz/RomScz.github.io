import { useLocale } from '../content'
import styles from './About.module.css'

export function About() {
  const { about } = useLocale().content

  return (
    <section id="about" aria-labelledby="about-title" className={`wrap ${styles.section}`}>
      <h2 id="about-title">{about.heading}</h2>
      <div className={styles.text}>
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}
