import { useEffect, useState } from 'react'
import { NAV_LINKS, SOCIAL_LINKS } from '../../../data/navigation'
import { useScrollDirection } from '../../../hooks/useScrollDirection'
import { cx } from '../../../utils/cx'
import styles from './Navbar.module.css'

const MENU_ID = 'main-menu'

export function Navbar() {
  const { direction, isAtTop } = useScrollDirection()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Hide only when scrolling down, away from the top, with the mobile menu closed
  const isHidden = direction === 'down' && !isAtTop && !isMenuOpen

  // While the mobile menu is open: lock page scroll and close it with Escape
  useEffect(() => {
    if (!isMenuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className={cx(styles.navbar, isHidden && styles.hidden, !isAtTop && styles.scrolled)}>
      <nav className={styles.inner} aria-label="Main">
        <a href="#home" className={styles.logo} onClick={closeMenu}>
          <img src="/images/letterLogo.png" alt="" width={36} height={36} />
          <span className={styles.logoText}>
            <span className={styles.logoName}>Ivan</span>
            <span className={styles.logoRole}>Software Dev</span>
          </span>
        </a>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={isMenuOpen}
          aria-controls={MENU_ID}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className={styles.toggleBar} />
          <span className={styles.toggleBar} />
          <span className={styles.toggleBar} />
        </button>

        <div id={MENU_ID} className={cx(styles.menu, isMenuOpen && styles.menuOpen)}>
          <ul className={styles.links}>
            {NAV_LINKS.map((link, index) => (
              <li key={link.href}>
                <a href={link.href} className={styles.link} onClick={closeMenu}>
                  <span className={styles.linkIndex}>{String(index + 1).padStart(2, '0')}</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <ul className={styles.socials}>
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <a href={href} className={styles.social} target="_blank" rel="noreferrer" aria-label={label}>
                  <Icon width={20} height={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}
