import type { ReactNode } from 'react'
import { cx } from '../../../utils/cx'
import styles from './Section.module.css'

type SectionProps = {
  /** Anchor target for the navbar links, e.g. "works" */
  id: string
  /** id of the heading that names this section (for screen readers) */
  labelledBy: string
  className?: string
  children: ReactNode
}

/** Shared wrapper for every content section: same width, spacing and anchor behavior. */
export function Section({ id, labelledBy, className, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx(styles.section, className)}>
      {children}
    </section>
  )
}
