import type { ComponentType, SVGProps } from 'react'
import { GitHubIcon } from '../components/icons/GitHubIcon'
import { LinkedInIcon } from '../components/icons/LinkedInIcon'

export type NavLink = {
  label: string
  /** In-page anchor, must match a section id */
  href: `#${string}`
}

export type SocialLink = {
  label: string
  href: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Works', href: '#works' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ivangonzalogomez/', icon: LinkedInIcon },
  { label: 'GitHub', href: 'https://github.com/VanitasXIV', icon: GitHubIcon },
]
