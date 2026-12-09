import { useState } from 'react'
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from '../../../data/projects'
import { cx } from '../../../utils/cx'
import { Section } from '../../layout/Section/Section'
import { Button } from '../../ui/Button/Button'
import { SectionTitle } from '../../ui/SectionTitle/SectionTitle'
import { ProjectCard } from './ProjectCard'
import styles from './Works.module.css'

type Filter = 'All' | ProjectCategory

const FILTERS: Filter[] = ['All', ...PROJECT_CATEGORIES]

export function Works() {
  const [filter, setFilter] = useState<Filter>('All')

  // Derived from state on every render: no need to store the filtered list
  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter)

  return (
    <Section id="works" labelledBy="works-title">
      <SectionTitle index="01" eyebrow="Works" title="Selected Projects" id="works-title" />

      <div className={styles.intro}>
        <p className={styles.text}>
          A selection of things I built: some for university, some from courses and certifications, and
          others in my free time.
        </p>

        <div className={styles.filters} role="group" aria-label="Filter projects by category">
          {FILTERS.map((option) => (
            <button
              key={option}
              type="button"
              className={cx(styles.filter, option === filter && styles.filterActive)}
              aria-pressed={option === filter}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <ul className={styles.grid}>
        {visibleProjects.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      <div className={styles.more}>
        <Button variant="secondary" href="https://github.com/VanitasXIV" target="_blank" rel="noreferrer">
          See more on GitHub
        </Button>
      </div>
    </Section>
  )
}
