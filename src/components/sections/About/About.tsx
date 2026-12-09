import { PROFILE, PROFILE_FACTS } from '../../../data/profile'
import { Section } from '../../layout/Section/Section'
import { Panel } from '../../ui/Panel/Panel'
import { SectionTitle } from '../../ui/SectionTitle/SectionTitle'
import styles from './About.module.css'

export function About() {
  return (
    <Section id="about" labelledBy="about-title">
      <SectionTitle index="02" eyebrow="About" title="This is my story" id="about-title" />

      <div className={styles.layout}>
        <div className={styles.bio}>
          <p>
            Technology has been part of my life since I was a kid. Video games are what made me curious
            about how software is built, and in high school I wrote my first programs in C++.
          </p>
          <p>
            Today I work full-time as a <strong className={styles.highlight}>{PROFILE.role}</strong> at{' '}
            {PROFILE.company}, where I started in their QA Academy. I'm part of the team on the{' '}
            {PROFILE.client} account, testing cmegroup.com and its iOS and Android apps. At the same time
            I'm pursuing an{' '}
            {PROFILE.degree} at {PROFILE.university}, in Argentina.
          </p>
          <p>
            I enjoy both sides of the work: building products and making sure they hold up. That mix of
            development and quality is what I want to keep growing in.
          </p>
        </div>

        <Panel label="ID_Card" accent="cyan">
          {/* A description list (<dl>) is the right HTML for label/value pairs */}
          <dl className={styles.facts}>
            {PROFILE_FACTS.map(({ label, value }) => (
              <div key={label} className={styles.fact}>
                <dt className={styles.label}>{label}</dt>
                <dd className={styles.value}>{value}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>
    </Section>
  )
}
