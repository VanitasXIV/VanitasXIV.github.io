import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cx } from '../../../utils/cx'
import styles from './Button.module.css'

type Variant = 'primary' | 'secondary'

type BaseProps = {
  variant?: Variant
  children: ReactNode
}

// With an href it renders a link (<a>)...
type LinkProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

// ...without one it renders a real <button>.
type NativeButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never }

export type ButtonProps = LinkProps | NativeButtonProps

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant = 'primary', className, children, ...anchorProps } = props
    return (
      <a className={cx(styles.button, styles[variant], className)} {...anchorProps}>
        <span className={styles.label}>{children}</span>
      </a>
    )
  }

  const { variant = 'primary', className, children, type = 'button', ...buttonProps } = props
  return (
    <button type={type} className={cx(styles.button, styles[variant], className)} {...buttonProps}>
      <span className={styles.label}>{children}</span>
    </button>
  )
}
