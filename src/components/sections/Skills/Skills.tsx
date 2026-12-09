import { SKILL_GROUPS } from '../../../data/skills'
import { Section } from '../../layout/Section/Section'
import { Panel } from '../../ui/Panel/Panel'
import { SectionTitle } from '../../ui/SectionTitle/SectionTitle'
import styles from './Skills.module.css'

// Panels cycle through the three neon colors
const ACCENTS = ['red', 'cyan', 'yellow'] as const

// Computed once from the data: adding a skill updates the counter automatically
const TOTAL_SKILLS = SKILL_GROUPS.reduce((total, group) => total + group.skills.length, 0)

export function Skills() {
  return (
    <Section id="skills" labelledBy="skills-title">
      <SectionTitle index="03" eyebrow="Skills" title="Tech stack" id="skills-title" />

      <p className={styles.status}>
        <span className={styles.statusDot} aria-hidden="true" />
        {TOTAL_SKILLS} modules loaded across {SKILL_GROUPS.length} systems
      </p>

      <div className={styles.grid}>
        {SKILL_GROUPS.map((group, index) => (
          <Panel
            key={group.id}
            label={`Sys_${String(index + 1).padStart(2, '0')}`}
            accent={ACCENTS[index % ACCENTS.length]}
          >
            <h3 className={styles.groupTitle}>{group.title}</h3>
            <ul className={styles.skills}>
              {group.skills.map((skill) => (
                <li key={skill} className={styles.skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </Section>
  )
}
