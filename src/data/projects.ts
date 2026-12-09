export const PROJECT_CATEGORIES = ['University', 'Course', 'Personal'] as const

/** 'University' | 'Course' | 'Personal', derived from the array above */
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

export type Project = {
  id: string
  title: string
  description: string
  /** Path inside /public */
  image: string
  category: ProjectCategory
  tags: string[]
  links: {
    code?: string
    demo?: string
  }
}

export const PROJECTS: Project[] = [
  {
    id: 'snake-game',
    title: 'Snake Game',
    description:
      'The classic Snake, written in x86 Assembly for DOSBox with three difficulty levels. Final project for the Data Processing Systems course.',
    image: '/images/projects/snake-game.png',
    category: 'University',
    tags: ['Assembly x86', 'TASM', 'DOSBox'],
    links: { code: 'https://github.com/VanitasXIV/SnakeGame' },
  },
  {
    id: 'review-magazine',
    title: 'Videogame Review Magazine',
    description:
      'Magazine-style article layout with a multi-column body, drop cap and social links, built with semantic HTML and CSS.',
    image: '/images/projects/review-magazine.png',
    category: 'Course',
    tags: ['HTML', 'CSS'],
    links: { demo: 'https://codepen.io/VanitasXIV/pen/LEPRjbd' },
  },
  {
    id: 'landing-page',
    title: 'Landing Page Website',
    description: 'Promotional landing page with a full-bleed background image, headline and call to action.',
    image: '/images/projects/landing-page.png',
    category: 'Course',
    tags: ['HTML', 'CSS'],
    links: { demo: 'https://codepen.io/VanitasXIV/details/ogvzeZy' },
  },
  {
    id: 'cafe-website',
    title: 'Fictional Cafe Website',
    description: 'Menu page for a fictional coffee shop, with product sections, prices and custom typography.',
    image: '/images/projects/cafe-website.png',
    category: 'Course',
    tags: ['HTML', 'CSS'],
    links: { demo: 'https://codepen.io/VanitasXIV/pen/wBwzJQK' },
  },
  {
    id: 'pomodoro-app',
    title: 'Pomodoro App',
    description:
      'Desktop Pomodoro timer that splits work into focus sessions and breaks, with configurable durations and sound alerts.',
    image: '/images/projects/pomodoro-app.png',
    category: 'Personal',
    tags: ['Python', 'Tkinter'],
    links: { code: 'https://github.com/VanitasXIV/PomodoroApp' },
  },
  {
    id: 'web-scraping',
    title: 'Web Scraping App',
    description: 'Python script that downloads web pages and extracts their data with urllib and BeautifulSoup.',
    image: '/images/projects/web-scraping.png',
    category: 'Personal',
    tags: ['Python', 'BeautifulSoup', 'urllib'],
    links: { code: 'https://github.com/VanitasXIV/WebScrapping' },
  },
]
