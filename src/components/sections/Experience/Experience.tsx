import { JOBS, type Job } from '../../../data/experience'
import { formatDuration, formatYearMonth } from '../../../utils/date'
import { cx } from '../../../utils/cx'
import { Section } from '../../layout/Section/Section'
import { Panel } from '../../ui/Panel/Panel'
import { SectionTitle } from '../../ui/SectionTitle/SectionTitle'
import styles from './Experience.module.css'

export function Experience() {
  return (
    <Section id="experience" labelledBy="experience-title">
      <SectionTitle index="04" eyebrow="Experience" title="Work log" id="experience-title" />

      {/* <ol>: the order matters (most recent first) */}
      <ol className={styles.timeline}>
        {JOBS.map((job) => (
          <TimelineItem key={job.id} job={job} />
        ))}
      </ol>
    </Section>
  )
}

function TimelineItem({ job }: { job: Job }) {
  const { role, company, companyUrl, client, start, end, highlights, tags } = job
  const isCurrent = end === undefined

  return (
    <li className={cx(styles.item, isCurrent && styles.current)}>
      <Panel label={isCurrent ? 'Active' : 'Archived'} accent={isCurrent ? 'cyan' : 'red'}>
        <p className={styles.period}>
          {/* <time dateTime> gives machines the exact date behind the readable text */}
          <time dateTime={start}>{formatYearMonth(start)}</time>
          {' – '}
          {end ? <time dateTime={end}>{formatYearMonth(end)}</time> : 'Present'}
          <span className={styles.duration}>{formatDuration(start, end)}</span>
        </p>

        <h3 className={styles.role}>{role}</h3>
        <p className={styles.company}>
          {companyUrl ? (
            <a href={companyUrl} target="_blank" rel="noreferrer" className={styles.companyLink}>
              {company}
            </a>
          ) : (
            company
          )}
          {client && <span className={styles.client}> · Client: {client}</span>}
        </p>

        <ul className={styles.highlights}>
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <ul className={styles.tags} aria-label="Tools">
          {tags.map((tag) => (
            <li key={tag} className={styles.tag}>
              {tag}
            </li>
          ))}
        </ul>
      </Panel>
    </li>
  )
}
