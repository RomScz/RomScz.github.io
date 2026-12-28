import { useLocale } from '../content'
import { CvLink } from './CvLink'
import styles from './Hero.module.css'
import { Ribbon } from './Ribbon'

export function Hero() {
  const { hero } = useLocale().content

  return (
    <section className={styles.hero}>
      <Ribbon variant="intro" />
      <div className={`wrap ${styles.content}`}>
        <h1>
          Romain <br />
          Sconza
        </h1>
        <p className={styles.role}>{hero.role}</p>
        <p className={styles.intro}>{hero.intro}</p>
        <div className={styles.actions}>
          <CvLink />
          <a className="button button-quiet" href="#contact">
            {hero.contact}
          </a>
        </div>
      </div>
    </section>
  )
}
