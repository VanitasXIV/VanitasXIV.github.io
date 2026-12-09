import styles from './SectionTitle.module.css'

type SectionTitleProps = {
  /** Section number shown in the eyebrow, e.g. "01" */
  index: string
  /** Small label above the title, e.g. "Works" */
  eyebrow: string
  title: string
  /** id for aria-labelledby on the parent <section> */
  id?: string
}

export function SectionTitle({ index, eyebrow, title, id }: SectionTitleProps) {
  return (
    <header className={styles.wrapper}>
      <p className={styles.eyebrow}>
        <span className={styles.index}>{index}</span>
        <span aria-hidden="true">{'//'}</span>
        {eyebrow}
      </p>
      {/* data-text feeds the two glitch copies drawn in CSS */}
      <h2 id={id} className={styles.title} data-text={title}>
        {title}
      </h2>
    </header>
  )
}
