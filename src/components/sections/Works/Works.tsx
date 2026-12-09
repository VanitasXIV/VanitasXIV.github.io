import { PROJECTS } from '../../../data/projects'
import { Section } from '../../layout/Section/Section'
import { Button } from '../../ui/Button/Button'
import { SectionTitle } from '../../ui/SectionTitle/SectionTitle'
import { ProjectCard } from './ProjectCard'
import styles from './Works.module.css'

export function Works() {
  return (
    <Section id="works" labelledBy="works-title">
      <SectionTitle index="01" eyebrow="Works" title="Selected Projects" id="works-title" />

      <p className={styles.intro}>
        A few things I've built, from low-level university work in Assembly to this very site.
      </p>

      <ul className={styles.grid}>
        {PROJECTS.map((project) => (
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
