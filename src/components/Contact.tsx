import { useLocale } from '../content'
import { EMAIL, LINKEDIN } from '../content/site'
import styles from './Contact.module.css'
import { CvLink } from './CvLink'

export function Contact() {
  const { contact } = useLocale().content

  return (
    <section id="contact" aria-labelledby="contact-title" className={styles.section}>
      <div className={`wrap ${styles.content}`}>
        <h2 id="contact-title">{contact.heading}</h2>
        <a className={styles.email} href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <div className={styles.row}>
          <CvLink className="button button-light" />
          <a className={styles.profile} href={LINKEDIN} rel="me">
            LinkedIn
          </a>
          <p>{contact.location}</p>
        </div>
      </div>
    </section>
  )
}
