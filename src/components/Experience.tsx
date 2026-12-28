import { useLocale } from '../content'
import type { Job, Mission } from '../content/types'
import styles from './Experience.module.css'
import { Ribbon } from './Ribbon'

export function Experience() {
  const { experience } = useLocale().content

  return (
    <section id="experience" aria-labelledby="experience-title" className={styles.section}>
      <div className={`wrap ${styles.timeline}`}>
        <div className={`ribbon-lane ${styles.track}`} aria-hidden="true" />
        <h2 id="experience-title">{experience.heading}</h2>
        <ol className={styles.jobs}>
          {experience.jobs.map((job) => (
            <JobEntry key={job.id} job={job} />
          ))}
        </ol>
      </div>
      <div className={styles.exit}>
        <Ribbon variant="outro" />
      </div>
    </section>
  )
}

function JobEntry({ job }: { job: Job }) {
  const { ui } = useLocale().content

  return (
    <li className={styles.job}>
      {/* The period below says the same thing in full. */}
      <span className={styles.roundel} aria-hidden="true">
        {job.startYear}
      </span>

      <header className={styles.jobHeader}>
        <h3>{job.company}</h3>
        <p className={styles.role}>{job.role}</p>
        <p className={styles.facts}>
          <span>{job.period}</span>
          <span>{job.place}</span>
          <span>{job.context}</span>
        </p>
      </header>

      {job.missions.map((mission) => (
        <MissionDetails key={mission.name ?? job.id} mission={mission} />
      ))}

      {job.stack && (
        <p className={styles.stack}>
          <span className="visually-hidden">{ui.stack}: </span>
          {job.stack.join(', ')}
        </p>
      )}
    </li>
  )
}

function MissionDetails({ mission }: { mission: Mission }) {
  return (
    <div className={styles.mission}>
      {mission.name && (
        <h4>
          {mission.name} <span>{mission.period}</span>
        </h4>
      )}
      {mission.highlights && (
        <dl className={styles.highlights}>
          {mission.highlights.map(({ title, text }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      )}
      <ul className={styles.points}>
        {mission.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  )
}
