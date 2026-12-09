import type { Project, ProjectCategory } from '../../../data/projects'
import { Panel } from '../../ui/Panel/Panel'
import styles from './ProjectCard.module.css'

// Each category gets its own neon color
const CATEGORY_ACCENT: Record<ProjectCategory, 'red' | 'cyan' | 'yellow'> = {
  University: 'red',
  Course: 'cyan',
  Personal: 'yellow',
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
          <img src={image} alt={`Screenshot of ${title}`} loading="lazy" className={styles.image} />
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
