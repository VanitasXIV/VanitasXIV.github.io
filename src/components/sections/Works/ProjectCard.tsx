import type { Project, ProjectCategory } from '../../../data/projects'
import { Panel } from '../../ui/Panel/Panel'
import styles from './ProjectCard.module.css'

// Each category gets its own neon color
const CATEGORY_ACCENT: Record<ProjectCategory, 'red' | 'cyan' | 'yellow'> = {
  University: 'red',
  Personal: 'cyan',
  Hackathon: 'yellow',
}

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { title, description, image, category, tags, links } = project

  return (
    <Panel label={category} accent={CATEGORY_ACCENT[category]} className={styles.card}>
      <article className={styles.article}>
        <div className={styles.media}>
          {image ? (
            <img src={image} alt={`Screenshot of ${title}`} loading="lazy" className={styles.image} />
          ) : (
            // No screenshot yet: a "no signal" screen with the project's initial
            <div className={styles.placeholder} aria-hidden="true">
              <span className={styles.placeholderInitial}>{title.charAt(0)}</span>
              <span className={styles.placeholderLabel}>No signal</span>
            </div>
          )}
        </div>

        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>

        <ul className={styles.tags} aria-label="Technologies">
          {tags.map((tag) => (
            <li key={tag} className={styles.tag}>
              {tag}
            </li>
          ))}
        </ul>

        <div className={styles.links}>
          {links.code && (
            <a href={links.code} target="_blank" rel="noreferrer" className={styles.link}>
              Source code <span aria-hidden="true">↗</span>
            </a>
          )}
          {links.demo && (
            <a href={links.demo} target="_blank" rel="noreferrer" className={styles.link}>
              Live demo <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </article>
    </Panel>
  )
}
