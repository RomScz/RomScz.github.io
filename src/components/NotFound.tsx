import { PATHS } from '../lib/locale'
import styles from './NotFound.module.css'

/** Served by GitHub Pages for any unknown address, so it speaks both languages. */
export function NotFound() {
  return (
    <main className={`wrap ${styles.page}`}>
      <h1>Off track</h1>
      <p>
        This page does not exist. <a href={PATHS.en}>Back to the home page</a>
      </p>
      <p lang="fr">
        Sortie de piste : cette page n’existe pas ou plus. <a href={PATHS.fr}>Retour à l’accueil</a>
      </p>
      <div className={styles.stripes} aria-hidden="true" />
    </main>
  )
}
