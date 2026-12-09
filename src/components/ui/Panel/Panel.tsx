import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../../../utils/cx'
import styles from './Panel.module.css'

type Accent = 'red' | 'cyan' | 'yellow'

type PanelProps = HTMLAttributes<HTMLDivElement> & {
  /** Optional tab shown on the top-left edge, e.g. "DATA_01" */
  label?: string
  accent?: Accent
  children: ReactNode
}

export function Panel({ label, accent = 'red', className, children, ...rest }: PanelProps) {
  return (
    <div className={cx(styles.panel, styles[accent], className)} {...rest}>
      {label && <span className={styles.label}>{label}</span>}
      <div className={styles.content}>{children}</div>
    </div>
  )
}
